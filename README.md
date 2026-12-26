# Quotely

[![Release](https://img.shields.io/github/v/release/ruchernchong/quotely?style=flat-square&logo=github&logoColor=white&label=release)](https://github.com/ruchernchong/quotely/releases)
[![CI](https://img.shields.io/github/actions/workflow/status/ruchernchong/quotely/ci.yml?branch=main&style=flat-square&logo=githubactions&logoColor=white&label=CI)](https://github.com/ruchernchong/quotely/actions/workflows/ci.yml)
[![Coverage](https://img.shields.io/codecov/c/github/ruchernchong/quotely?style=flat-square&logo=codecov&logoColor=white&label=coverage)](https://codecov.io/gh/ruchernchong/quotely)
[![License](https://img.shields.io/github/license/ruchernchong/quotely?style=flat-square&label=license)](LICENSE)

[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![pnpm](https://img.shields.io/badge/pnpm-F69220?style=flat-square&logo=pnpm&logoColor=white)](https://pnpm.io)
[![Vercel AI SDK](https://img.shields.io/badge/Vercel_AI_SDK-000000?style=flat-square&logo=vercel&logoColor=white)](https://ai-sdk.dev/)
[![Vercel AI Gateway](https://img.shields.io/badge/Vercel_AI_Gateway-000000?style=flat-square&logo=vercel&logoColor=white)](https://vercel.com/docs/ai-gateway)
[![Claude Haiku 5.5](https://img.shields.io/badge/Claude_Haiku_5.5-D97757?style=flat-square&logo=anthropic&logoColor=white)](https://www.anthropic.com/claude)

A motivational quote generator built with TypeScript and pnpm, powered by Vercel AI SDK. Automatically generates and stores
inspirational quotes with AI-generated titles.

## ✨ Features

- 🤖 AI-powered quote generation using Claude Haiku 5.5 via Vercel AI Gateway, with a free-tier fallback
- 🎨 **Advanced variety system** - 7,200 unique combinations (20 themes × 12 tones × 10 styles × 3 lengths)
- 📝 Generates both quote text and creative titles
- 💾 Dual storage: JSON + organized Markdown files
- 📅 Automatic organization by date (`quotes/yyyy/mm/`)
- 🔄 Smart duplicate handling - replaces quotes for same day
- 🔐 **Keyless** - No AI API key: GitHub Actions OIDC → Vercel Trusted Sources → AI Gateway via Vercel OIDC
- ⚙️ Automated daily commits via GitHub Actions, triggered on time by a Vercel Schedule (GitHub token from Vercel Connect)
- 🎯 Modular, maintainable architecture

## 🚀 Quick Start

### Daily automation (keyless)

A [Vercel Schedule](https://vercel.com/docs/schedules) dispatches the daily GitHub Actions workflow at 00:00 UTC
(GitHub's own `schedule:` trigger often starts hours late). The workflow commits the quote. The AI call runs as a durable
[Vercel Workflow](https://vercel.com/docs/workflows) in an h3 app on Vercel (`src/server.ts`, built with Nitro), which
reaches AI Gateway with its own Vercel OIDC token. No API keys are stored anywhere.

One-time setup:

1. **Import this repo into Vercel** as a project. `vercel.ts` builds the h3 app with Nitro (`pnpm build`) and skips deployments for the
   daily quote commits.
2. **Settings → Deployment Protection**: set **All Deployments** (Standard Protection leaves the production domain
   public, so anyone could spend your AI Gateway credits).
3. **Deployment Protection → Trusted Sources → External Services → Add → GitHub Actions**: select this repository
   and allow **Production**.
4. **GitHub repo → Settings → Secrets and variables → Actions → Variables**: add `QUOTE_ENDPOINT` set to the
   production URL of the function, e.g. `https://<project>.vercel.app/api/quote`.
5. **Vercel Connect GitHub connector** (lets the schedule dispatch the workflow without a stored token). From a
   directory linked to the project (`vercel link`):

   ```bash
   vercel connect create github --name quotely-dispatch
   vercel connect attach github/quotely-dispatch -e production
   ```

   `create` opens the browser to make a GitHub App (its name must be unique on GitHub, e.g. `Quotely Dispatch`), then
   install it on this repository only, with **Actions: Read and write**. If you
   use another name, update `GITHUB_CONNECTOR` in `src/config.ts`. Check it with
   `vercel connect token github/quotely-dispatch --subject app`.

Nitro emits the schedule (`quote.dispatch`, `0 0 * * *`) with the deployment. It targets a private function that only
Vercel Schedules can invoke. It requests a short-lived GitHub App installation token from Vercel Connect (authenticated
by the deployment's Vercel OIDC token) and calls the `workflow_dispatch` API for `generate-quote.yml` on `main`. Run it
on demand with `vercel schedules invoke quote.dispatch`.

The workflow (`.github/workflows/generate-quote.yml`) requests a GitHub OIDC token (`id-token: write`), sends
`POST /api/quote` with it in the `x-vercel-trusted-oidc-idp-token` header to start a workflow run, polls
`GET /api/quote/:runId` until the run completes, writes the quote files and commits them with the built-in
`GITHUB_TOKEN`.

### Run Locally

**1. Install dependencies:**

```bash
pnpm install
```

**2. Configure environment:**

Create a `.env` file:

```bash
# Required: an AI Gateway key, or run `vercel link` then `vercel env pull .env` for a 12-hour OIDC token
AI_GATEWAY_API_KEY=your_key_here
```

**3. Generate a quote:**

```bash
pnpm exec tsx src/generate-quote.ts
```

## 📁 How It Works

1. **Generate**: Uses Vercel AI SDK with Claude Haiku 5.5 (via Vercel AI Gateway) to create structured quotes (title + text)
    - Randomly selects theme, tone, style, and length from variety system
    - Creates unique, context-rich prompts for maximum creativity
    - Prevents repetitive or generic quotes
2. **Check**: Detects if a quote already exists for today's date
3. **Store/Replace**:
    - **New quote**: Adds to `quotes.json` and creates new markdown file
    - **Existing quote**: Replaces entry in `quotes.json` and updates markdown file (deletes all files matching date
      pattern first)
    - Files stored at `quotes/yyyy/mm/dd-title-slug.md`
4. **Automate**: a Vercel Schedule dispatches GitHub Actions daily at 00:00 UTC; the workflow starts the quote workflow on Vercel, polls it for the quote, and commits it

## 🧭 Architecture

A Vercel Schedule dispatches the daily GitHub Actions run; GitHub Actions makes the daily commit; a durable Vercel Workflow on a protected deployment makes the AI call. No API keys are stored anywhere.

```mermaid
flowchart LR
  subgraph GitHub
    WF["Generate Quote workflow<br/>workflow_dispatch, id-token: write"]
    REPO[("This repo<br/>quotes.json, quotes/")]
  end
  subgraph Vercel
    SC["Vercel Schedule<br/>0 0 * * * UTC"]
    TK["Private function<br/>quote:dispatch task"]
    VC["Vercel Connect<br/>GitHub App token"]
    TS["Deployment Protection<br/>Trusted Sources: this repo only"]
    FN["h3 app<br/>POST /api/quote<br/>GET /api/quote/:runId"]
    WK["Vercel Workflow<br/>generateQuoteStep"]
    GW["AI Gateway<br/>auth: Vercel OIDC"]
  end
  SC --> TK -- "Vercel OIDC" --> VC
  TK -- "workflow_dispatch" --> WF
  WF -- "GitHub OIDC token" --> TS --> FN --> WK --> GW --> M["Claude Haiku 5.5<br/>fallback: Nemotron"]
  WF -- "commit via GITHUB_TOKEN" --> REPO
```

```mermaid
sequenceDiagram
  participant S as Vercel Schedule
  participant C as Vercel Connect
  participant W as Workflow
  participant G as GitHub OIDC
  participant F as h3 app (Vercel)
  participant K as Vercel Workflow
  participant A as AI Gateway
  participant R as Repo
  S->>C: getToken (Vercel OIDC)
  C-->>S: GitHub App installation token
  S->>W: POST workflow_dispatch (ref: main)
  W->>G: Request ID token
  G-->>W: ID token
  W->>F: POST /api/quote with x-vercel-trusted-oidc-idp-token
  Note over F: Trusted Sources check
  F->>K: start(generateQuoteWorkflow)
  F-->>W: runId
  K->>A: generateText in a step (Vercel OIDC)
  A-->>K: Title and text
  loop until completed
    W->>F: GET /api/quote/:runId
    F-->>W: status (and quote when completed)
  end
  W->>W: Write quote files
  W->>R: git push via GITHUB_TOKEN
```

## 🏗️ Project Structure

```
vercel.ts                  # Vercel project configuration (@vercel/config)
nitro.config.ts            # Nitro build: workflow/nitro module, daily Vercel Schedule for the dispatch task
src/
├── server.ts              # h3 app on Vercel: POST /api/quote starts the workflow, GET /api/quote/:runId polls it
├── tasks/
│   └── dispatch-quote.ts      # Scheduled task: Vercel Connect GitHub token → workflow_dispatch
├── workflows/
│   └── generate-quote.ts      # Vercel Workflow: one retryable step that calls AI Gateway (OIDC)
├── config.ts              # Constants
├── config/
│   └── quote-variety.ts       # Variety system (themes, tones, styles, lengths)
├── types/quote.ts         # TypeScript interfaces
├── services/              # Core services
│   ├── generator.ts           # AI quote generation with variety system
│   ├── json-storage.ts        # JSON read/write/replace operations
│   └── markdown-storage.ts    # Markdown create/delete operations
└── generate-quote.ts      # Main script: fetch (CI) or generate (local) a quote, then store it
tests/
└── services/              # Service-layer tests (14 test cases)
    ├── json-storage.test.ts   # JSON storage & replacement tests
    └── markdown-storage.test.ts # Markdown storage & deletion tests
```

### 🎨 Quote Variety System

Every quote is generated with unique characteristics by randomly combining:

**20 Themes**: career, relationships, creativity, resilience, adventure, mindfulness, courage, wisdom, health, change,
purpose, authenticity, leadership, gratitude, failure, time, solitude, passion, discipline, freedom

**12 Tones**: powerful, gentle, humorous, philosophical, poetic, raw, practical, provocative, warm, mysterious,
rebellious, serene

**10 Styles**: metaphorical, storytelling, direct advice, question-based, paradoxical, contrarian, observational,
comparative, imperative, reflective

**3 Lengths**: brief (20-40 words), standard (40-70 words), expansive (70-100 words)

**Result**: 7,200 possible combinations ensuring fresh, diverse quotes every day.

## 🧪 Development

**Testing:**

```bash
pnpm test

# With coverage (text, lcov, json-summary)
pnpm test:coverage

# Workflow integration tests (@workflow/vitest, in-process Local World, mock AI SDK model)
pnpm test:integration
```

Tests use Vitest's `describe`/`it("should …")` convention and rely on Node-compatible modules via `node:`-prefixed
imports when dealing with the filesystem.

**Code Quality:**

This project uses [Biome](https://biomejs.dev) for linting and formatting:

```bash
# Format code
pnpm format

# Lint code
pnpm lint
```

**Git Hooks:**

This project uses [Husky](https://typicode.github.io/husky/) to enforce code quality and security:

- **pre-commit**: Runs [GitLeaks](https://github.com/gitleaks/gitleaks) for secrets detection, then Biome on staged files
- **commit-msg**: Validates commit messages follow [Conventional Commits](https://conventionalcommits.org/) format

**Security:**
- Secrets detection via GitLeaks before every commit
- Workflow concurrency limits prevent race conditions
- Pinned runtime versions (pnpm with Node.js 26) for reproducible builds

## 🤖 GitHub Actions

### Workflow Behavior

- **Trigger**: dispatched daily at 00:00 UTC by the `quote.dispatch` Vercel Schedule
- **First run of the day**: Creates new quote and commits
- **Subsequent runs**: Replaces existing quote and commits
- Each run creates a commit with message `chore: update quote [skip ci]`
- **Backfill**: run the workflow manually with the `dates` input (e.g. `2026-10-28 2026-10-29`) to generate quotes for
  those dates instead of today, all in one commit

**Additional workflows:**

`.github/workflows/ci.yml` runs tests with coverage on pull requests and pushes to `main`, uploading results to Codecov. `.github/workflows/release.yml` runs `semantic-release` after CI succeeds on `main`.

## 📦 Releases

Semantic-release keeps project versions, changelog entries, and GitHub releases in sync with Conventional Commits.

- `.github/workflows/ci.yml` runs `pnpm test:coverage` and `pnpm test:integration` on pull requests and pushes to `main`
- `.github/workflows/release.yml` runs after CI succeeds on `main` and executes `pnpm exec semantic-release`
- Releases update `CHANGELOG.md`, tag the commit, and publish GitHub releases without publishing to npm
- Run `pnpm release` locally to trigger the same flow (requires `GITHUB_TOKEN` with repo scope when run outside CI)

## 🛠️ Tech Stack

**Runtime & Language:**

- [Node.js](https://nodejs.org) - JavaScript runtime
- [pnpm](https://pnpm.io) - Fast, disk-efficient package manager
- TypeScript - Type safety

**AI & Data:**

- [Vercel AI SDK](https://ai-sdk.dev) - AI integration framework
- [Vercel AI Gateway](https://vercel.com/docs/ai-gateway) - Unified model access (Claude Haiku 5.5 by default)
- [Vercel Schedules](https://vercel.com/docs/schedules) + [Vercel Connect](https://vercel.com/docs/connect) - Daily
  trigger with a short-lived GitHub App token
- [Zod](https://zod.dev) - Schema validation


**Utilities:**

- [date-fns](https://date-fns.org) - Date formatting
- [slugify](https://github.com/simov/slugify) - String slugification

**Code Quality:**

- [Biome](https://biomejs.dev) - Fast formatter and linter
- [Husky](https://typicode.github.io/husky/) - Git hooks
- [lint-staged](https://github.com/lint-staged/lint-staged) - Pre-commit file linting
- [commitlint](https://commitlint.js.org/) - Commit message validation
