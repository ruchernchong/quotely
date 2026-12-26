# AGENTS.md

This file provides guidance to AI coding agents (Claude Code, Codex, Cursor, etc.) when working with code in this repository.

## Project Overview

Quotely is a motivational quote generator that uses AI to create inspirational quotes with titles. It stores quotes in
two formats:

- **JSON**: All quotes in `quotes.json` with metadata (title, text, date, timestamp)
- **Markdown**: Individual files organized by date in `quotes/yyyy/mm/dd-title-slug.md`

A Vercel Schedule dispatches the daily GitHub Actions job (GitHub token from Vercel Connect), which commits with the built-in
`GITHUB_TOKEN`; the AI call runs as a Vercel Workflow in an h3 app on Vercel (`src/server.ts`, built with Nitro) so no
AI API key is stored anywhere. It is not
published as a reusable action.


## Commands

**Generate a quote:**

```bash
pnpm exec tsx src/generate-quote.ts

# Backfill specific dates instead of today (space or comma separated yyyy-MM-dd)
QUOTE_DATES="2026-10-28 2026-10-29" pnpm exec tsx src/generate-quote.ts
```

Backfilled quotes are inserted before the first later date in `quotes.json` and get a `yyyy-MM-ddT00:00:00.000Z`
timestamp, because the markdown path is derived from the timestamp. In CI, dispatch the Generate Quote workflow with
the `dates` input.

**Install dependencies:**

```bash
pnpm install
```

**Run the server locally (Nitro + Vercel Workflows):**

```bash
# h3 app on http://localhost:3000; POST /api/quote, then GET /api/quote/:runId
pnpm dev

# Production build (what Vercel runs)
pnpm build
```

**Run tests:**

```bash
pnpm test

# With coverage (text, lcov, json-summary)
pnpm test:coverage

# Workflow integration tests (@workflow/vitest, in-process Local World, mock AI SDK model)
pnpm test:integration
```

Unit tests (`vitest.config.ts`) exclude `*.integration.test.ts`; those run only under `vitest.integration.config.ts`,
whose `workflow()` plugin compiles the directives and inlines `@workflow/vitest` so `vi.mock("ai")` reaches step code.
Keep `@workflow/vitest` on the same major as `workflow`.

Tests use Vitest's `describe`/`it("should …")` convention and rely on Node-compatible modules via `node:`-prefixed
imports when dealing with the filesystem.

**Code quality:**

```bash
# Format code
pnpm format

# Lint code
pnpm lint
```

## Architecture

### Modular Structure

```
vercel.ts                  # Vercel project config (@vercel/config): nitro framework, `pnpm build`, ignoreCommand
nitro.config.ts            # Nitro build: routes everything to src/server.ts, workflow/nitro module (default options),
                           #   quote:dispatch task on a private Vercel Schedule (0 0 * * * UTC)
src/
├── server.ts              # h3 app on Vercel: GET / service info, POST /api/quote starts the workflow (returns runId),
│                          #   (run pinned to region sin1); GET /api/quote/:runId returns the run status and, once completed, the quote
├── tasks/
│   └── dispatch-quote.ts      # quote:dispatch Nitro task: Vercel Connect GitHub App token → workflow_dispatch on main
├── workflows/
│   └── generate-quote.ts      # generateQuoteWorkflow ("use workflow") → generateQuoteStep ("use step") → generateQuote
├── prompts/
│   └── generate-quote.ts      # GENERATE_QUOTE_PROMPT template string ({{theme}}, {{tone}}, {{style}}, {{length}})
├── config.ts              # Constants (file paths, GitHub connector/repo/workflow for the dispatch)
├── config/
│   └── quote-variety.ts       # Quote variety configuration (themes, tones, styles, lengths)
├── types/quote.ts         # TypeScript interfaces
├── services/
│   ├── generator.ts           # AI quote generation with variety system (Claude Haiku 5.5 via AI Gateway, Nemotron fallback)
│   ├── json-storage.ts        # JSON read/write/replace operations
│   ├── markdown-storage.ts    # Markdown file creation/deletion (supports optional baseDir override)
│   └── quote-client.ts        # fetchQuote: GitHub OIDC token → start the workflow run → poll until completed (CI only)
└── generate-quote.ts      # Main script: fetch quote from QUOTE_ENDPOINT (CI) or generate locally, then store
tests/
├── config/
│   └── quote-variety.test.ts  # Variety lists, 7,200 combinations, random picks
├── services/              # Service-layer tests
│   ├── generator.test.ts      # Prompt filling, gateway() model + fallback (generateText mocked)
│   ├── json-storage.test.ts   # JSON storage tests
│   ├── markdown-storage.test.ts # Markdown storage tests
│   └── quote-client.test.ts   # fetchQuote OIDC, start and poll flow (fetch and env stubbed)
├── tasks/
│   └── dispatch-quote.test.ts # Connect token + workflow_dispatch call (@vercel/connect, nitro/task and fetch mocked)
├── workflows/
│   ├── generate-quote.test.ts # generateQuoteStep as a plain function: FatalError mapping
│   └── generate-quote.integration.test.ts # Whole workflow via @workflow/vitest (vitest.integration.config.ts)
└── utils/
    └── read-markdown.test.ts  # Template file loading
.github/workflows/
├── ci.yml                 # Unit tests with coverage + Codecov upload, then workflow integration tests
├── generate-quote.yml     # Quote generation workflow, dispatched daily by the Vercel Schedule (runs the Vercel Workflow, then commits)
└── release.yml           # Semantic release workflow
```

**Note**: Utility functions (date formatting, slugification) are now handled by external packages (`date-fns`,
`slugify`).

### Data Flow

1. **Generate**: `services/generator.ts` uses Vercel AI SDK with `generateText()` and `Output.object()` to create structured quotes (title +
   text) via Claude Haiku 5.5 (Vercel AI Gateway, falling back to free-tier Nemotron) with dynamic variety system
    - Randomly selects from 20 themes (career, creativity, courage, purpose, etc.)
    - Randomly selects from 12 tones (poetic, raw, humorous, philosophical, etc.)
    - Randomly selects from 10 styles (metaphorical, question-based, paradoxical, etc.)
    - Randomly selects from 3 length ranges (brief, standard, expansive)
    - Creates unique, context-rich prompts for each generation (7,200 possible combinations)
2. **Check for duplicates**: `services/json-storage.ts` checks if a quote already exists for today's date
3. **Store/Replace JSON**: Either appends new quote or replaces existing quote in `quotes.json` array
4. **Store Markdown**: `services/markdown-storage.ts` creates `quotes/yyyy/mm/dd-title-slug.md` with formatted content
   (when replacing, deletes all markdown files matching the date pattern first, e.g., all `06-*.md` files)
5. **Automate**: the `quote.dispatch` Vercel Schedule runs the `quote:dispatch` Nitro task at 00:00 UTC, which dispatches
   `.github/workflows/generate-quote.yml` on `main` (see Daily Trigger below). The workflow runs with `id-token: write`. `generate-quote.ts` requests a
   GitHub OIDC token, sends `POST` to `QUOTE_ENDPOINT` (repo variable) with it in the `x-vercel-trusted-oidc-idp-token`
   header to start `generateQuoteWorkflow`, then polls `GET {QUOTE_ENDPOINT}/{runId}` every 2s (5-minute timeout) until
   the run is `completed` (`failed`/`cancelled` throw).
   The Vercel project uses Deployment Protection (All Deployments) + Trusted Sources (GitHub Actions, this repo) to admit
   only that caller. The workflow then commits `quotes.json` and `quotes/`

**Daily Trigger** (`nitro.config.ts`, `src/tasks/dispatch-quote.ts`): GitHub's `schedule:` trigger started runs hours
late, so a Vercel Schedule triggers the run instead; `generate-quote.yml`'s `schedule:` trigger is commented out, so it runs only on
`workflow_dispatch` (uncomment it only as a fallback: a late run would replace the day's quote or cancel the dispatched run). `experimental.tasks` + `scheduledTasks` + `vercel.schedules: "private"`
make Nitro's `vercel` preset emit a Build Output API schedule named `quote.dispatch` targeting a private `_vercel/tasks`
function with the `schedule/v1beta` trigger; it has no route, and the public catch-all function answers 404 on
`/_vercel/tasks`. `scheduler.runner: false` keeps the in-process cron runner off. Nitro does not resolve config task handler
paths, so `nitro.config.ts` passes an absolute path. The task calls `getToken(GITHUB_CONNECTOR, { subject: { type: "app" } })`
from `@vercel/connect` (authenticated by the deployment's Vercel OIDC token) for a short-lived GitHub App installation token,
then `POST /repos/ruchernchong/quotely/actions/workflows/generate-quote.yml/dispatches` with `{ ref: "main" }`. Schedule
function targets are not retried; a failure shows as a 500 in `vercel schedules executions list quote.dispatch`. Keep the
task name stable: renaming it renames the schedule and resets its history.

**Duplicate Handling**: The script automatically replaces quotes for the current date instead of creating duplicates. This
maintains data integrity while ensuring consistent behavior. Running the script multiple times on the same day will replace
the existing quote rather than skip or append.

### AI Integration

- Uses Vercel AI SDK (`ai` package) routed through Vercel AI Gateway (`gateway("provider/model")` from `ai`, no provider package)
- Model: `anthropic/claude-haiku-5.5` for creative quote generation (any ID from https://ai-gateway.vercel.sh/v1/models works).
  It is not on the AI Gateway free tier, so it needs AI Gateway credits. `providerOptions.gateway.models` falls back to
  the free-tier `nvidia/nemotron-3.5-lightning-free` when Haiku fails
- Schema validation with Zod ensures quotes have both `title` and `text`
- Auth: on Vercel the AI SDK uses the deployment's Vercel OIDC token automatically (no key). Locally, set
  `AI_GATEWAY_API_KEY` or run `vercel env pull .env` for a 12-hour `VERCEL_OIDC_TOKEN`
- `generator.ts` uses relative imports for runtime values because Nitro and the workflow step bundle build it, and imports
  the prompt from `src/prompts/generate-quote.ts` (a string, not a `.md` read from disk) so every bundle ships it
- **Vercel Workflows** (`workflow` package, `workflow/nitro` module): `src/workflows/generate-quote.ts` wraps the AI call in
  a `"use step"` function; the `"use workflow"` function only orchestrates. Retries use the defaults (Workflow step retries and
  the AI SDK's own); `generateText` has a 120s `abortSignal` timeout (the step's function has `maxDuration: "max"`). Non-retryable `APICallError`s (auth, bad request) become `FatalError`.
  `zod` must stay on the version `@workflow/world-vercel` needs (it bundles into the step code and calls `z.compile`). Local runs with
  `pnpm dev` store state in `.workflow-data/`; inspect them with `pnpm exec workflow web` or
  `pnpm exec workflow inspect runs`

**Quote Variety System** (`config/quote-variety.ts`):

The variety system ensures each generated quote is unique and diverse by randomly combining:

- **20 Themes**: career and ambition, relationships and connection, creativity and innovation, resilience and
  perseverance, adventure and exploration, mindfulness and presence, courage and fear, wisdom and learning, health and
  vitality, change and transformation, purpose and meaning, authenticity and self-expression, leadership and influence,
  gratitude and appreciation, failure and growth, time and mortality, solitude and reflection, passion and enthusiasm,
  discipline and consistency, freedom and independence

- **12 Tones**: powerful and commanding, gentle and nurturing, humorous and playful, philosophical and contemplative,
  poetic and lyrical, raw and honest, practical and straightforward, provocative and challenging, warm and encouraging,
  mysterious and enigmatic, rebellious and unconventional, serene and peaceful

- **10 Styles**: metaphorical (using nature, journey, or object metaphors), storytelling (brief narrative or parable),
  direct advice (clear actionable wisdom), question-based (posing thought-provoking questions), paradoxical (embracing
  contradictions), contrarian (challenging common beliefs), observational (keen insights about human nature),
  comparative
  (contrasting two concepts), imperative (strong calls to action), reflective (looking inward)

- **3 Lengths**: brief (20-40 words), standard (40-70 words), expansive (70-100 words)

This creates **7,200 possible combinations**, preventing repetitive quotes and ensuring fresh, creative content daily.

### Storage Patterns

**JSON Storage** (`quotes.json`):

```json
[
  {
    "title": "Embrace the Journey",
    "text": "Quote text here...",
    "date": "2025-10-05",
    "timestamp": "2025-10-05T16:00:00.000Z"
  }
]
```

**JSON Storage Functions**:

- `loadQuotes()` - Load all quotes from JSON
- `saveQuotesToJson()` - Save quotes array to JSON
- `hasTodaysQuote(date)` - Check if quote exists for date
- `getQuoteByDate(date)` - Retrieve quote for specific date
- `replaceQuoteByDate(quote)` - Replace existing quote with same date

**Markdown Files** (`quotes/2025/10/06-embrace-the-journey.md`):

```markdown
---
title: "Embrace the Journey"
date: "2025-10-06"
---

> Quote text here...
```

**Markdown Storage Functions**:

- `saveQuoteToMarkdown(quote, date, options?)` - Create markdown file with title-slug in filename
- `deleteQuoteMarkdown(quote, options?)` - Delete all markdown files matching the date (e.g., `06-*.md`) to support
  replacement even when titles change

## Configuration

### Local Development

Required environment variables in `.env`:

```bash
# Required for local generation: AI Gateway key, or `vercel link` + `vercel env pull .env` (OIDC token)
AI_GATEWAY_API_KEY=your_key_here
```

### Vercel + GitHub Actions (keyless)

- **Vercel project** (this repo): Deployment Protection set to **All Deployments**; Trusted Sources → External Services
  → GitHub Actions for this repository, Production.
- **GitHub repo variable**: `QUOTE_ENDPOINT` = production URL of `/api/quote` (not a secret).
- **Vercel Connect**: GitHub connector `github/quotely-dispatch` (`vercel connect create github --name quotely-dispatch`; GitHub App
  `quotely-dispatch` owned by ruchernchong, on this repo only with Actions: Read and write), attached to the project for Production
  (`vercel connect attach github/quotely-dispatch -e production`). No GitHub token is stored; `GITHUB_CONNECTOR` in
  `src/config.ts` must match the connector UID.
- **Workflow runtime**: `pnpm/setup` (pnpm + Node.js from `devEngines`), then `pnpm exec tsx src/generate-quote.ts`.
- Daily quote commits only touch `quotes.json`/`quotes/`, so `vercel.ts`'s `ignoreCommand` skips those deployments.

## Code Quality

This project uses **Biome** for formatting and linting:

- **Formatter**: Enabled with space indentation, double quotes
- **Linter**: Enabled with recommended rules
- **Auto-organize imports**: Configured via assist actions
- Configuration: `biome.json`

**Git Hooks:**

- **pre-commit**: Runs GitLeaks for secrets detection, then `lint-staged` to check and fix staged files with Biome
- **commit-msg**: Validates commit messages against Conventional Commits specification via commitlint

Hooks are managed via Husky and configured in `.husky/` directory.

**Security:**

- **GitLeaks integration**: Pre-commit hook runs `gitleaks git --staged --redact --verbose` to detect secrets before commits
- **Workflow concurrency**: Generate quote workflow uses concurrency groups to prevent race conditions
- **Pinned runtime version**: `devEngines` pins pnpm and Node.js 26 for reproducibility

## Conventional Commits

This project enforces **Conventional Commits** specification for commit messages:

- **Format**: `type: subject` (no scope — scopes are disallowed since this is not a monorepo)
- **Allowed types**: `build`, `chore`, `ci`, `docs`, `feat`, `fix`, `perf`, `refactor`, `revert`, `style`, `test`
- **Automated validation**: Git hooks (husky + commitlint) validate messages before commit

**Examples:**

```bash
feat: add quote generation feature
fix: correct date formatting in markdown
docs: update README with installation steps
chore: update dependencies
```

The commit message format is automatically enforced via the `commit-msg` git hook.

## Semantic Release

This project uses **semantic-release** to automate versioning and releases based on Conventional Commits:

**How it works:**

- Analyzes commit messages to determine version bumps:
    - `feat:` commits → minor version (e.g., 1.0.0 → 1.1.0)
    - `fix:` commits → patch version (e.g., 1.0.0 → 1.0.1)
    - `BREAKING CHANGE:` in commit body → major version (e.g., 1.0.0 → 2.0.0)
- Automatically generates `CHANGELOG.md` from commit messages (`chore` commits, including the daily quote commits, are
  hidden from the changelog and release notes)
- Creates Git tags (e.g., `v1.2.0`)
- Creates GitHub releases with release notes
- Updates `package.json` version

**Automation:**

- Releases are triggered automatically via GitHub Actions (`.github/workflows/release.yml`) once the CI workflow
  (`.github/workflows/ci.yml`) succeeds for a push to `main` (`workflow_run` trigger)
- Tests must pass before the release workflow runs; failed or cancelled CI runs skip the release
- Workflow runs `pnpm exec semantic-release` with `GITHUB_TOKEN` authentication

**Manual release:**

```bash
pnpm release
```

**Configuration:**

- `.releaserc.json` - Semantic release configuration
- Plugins: commit-analyzer, release-notes-generator, changelog, exec, github, git. `@semantic-release/exec` bumps
  `package.json` with `pnpm version`; `@semantic-release/npm` is not used because it shells out to `npm`, which fails the
  `devEngines` pnpm check
- Package is marked as `private` to prevent npm publishing

**Note**: The workflow includes `[skip ci]` in release commits to prevent infinite loops.

## Documentation Maintenance

This section defines when changes require updates to project documentation.

### When to Update AGENTS.md

Update this file when making changes that affect how AI assistants or developers work with the codebase:

**Architecture & Structure:**

- New services, modules, or major architectural changes
- Changes to data flow or processing pipelines
- New functions/APIs in existing services (update function lists)
- Changes to file organization or project structure

**Configuration & Environment:**

- New environment variables or configuration options
- Changes to existing configuration requirements
- Updates to .env setup or secrets management

**Dependencies & Integrations:**

- New external services (AI providers, observability tools, APIs)
- Major dependency additions or replacements
- Changes to AI model configuration or providers
- Updates to telemetry or monitoring systems

**Development Workflow:**

- New commands or scripts
- Changes to testing patterns or test structure
- Updates to git hooks or automation
- New code quality tools or linting rules

**Data & Storage:**

- Changes to JSON or Markdown storage patterns
- New storage functions or data transformations
- Updates to duplicate handling or replacement logic

### When to Update README.md

Update this file when making changes that affect user experience or project setup:

**Features & Functionality:**

- New user-facing features
- Major functionality additions or changes
- Updates to quote generation behavior (themes, tones, styles)

**Setup & Installation:**

- Changes to installation steps
- New environment variables users need to configure
- Updates to API key requirements or setup
- Changes to GitHub Actions secrets

**Usage & Commands:**

- New CLI commands or scripts
- Changes to how users run or interact with the project
- Updates to testing or development commands

**Tech Stack:**

- New major dependencies or frameworks
- Changes to runtime (Node, pnpm, etc.)
- Updates to AI models or providers

**Automation:**

- Changes to GitHub Actions behavior or schedule
- Updates to workflow triggers or automation logic

### Quick Reference Checklist

Before committing changes, ask:

- [ ] Did I add/modify services or core functionality? → Update **AGENTS.md** Architecture section
- [ ] Did I add new environment variables? → Update **both** Configuration sections
- [ ] Did I add external integrations or dependencies? → Update **both** (technical details in AGENTS.md, user impact in
  README.md)
- [ ] Did I change user-facing features? → Update **README.md** Features section
- [ ] Did I modify commands or workflows? → Update **both** Commands sections
- [ ] Did I change data storage patterns? → Update **AGENTS.md** Storage Patterns section

**Rule of thumb**: If it changes behavior, configuration, or structure, update documentation. When in doubt, update it.

## AI Assistant Integration

### Context7 MCP

This project is configured for use with Claude Code, which includes the Context7 MCP (Model Context Protocol) server for
accessing up-to-date library documentation.

**Capabilities:**

- Fetch current documentation for any library or framework used in the project
- Access version-specific API references and best practices
- Get accurate code examples and usage patterns
- Query documentation for dependencies without leaving the development workflow

**Usage:**
When working on this project, Claude Code can automatically retrieve documentation for any library by name. This ensures
accurate, current guidance based on the actual library versions in use, rather than relying on potentially outdated
training data.

No manual setup required—Context7 integration is automatically available when using Claude Code.
