# Quotely

[![Release](https://img.shields.io/github/v/release/ruchernchong/quotely?style=flat-square&logo=github&logoColor=white&label=release)](https://github.com/ruchernchong/quotely/releases)
[![CI](https://img.shields.io/github/actions/workflow/status/ruchernchong/quotely/ci.yml?branch=main&style=flat-square&logo=githubactions&logoColor=white&label=CI)](https://github.com/ruchernchong/quotely/actions/workflows/ci.yml)
[![Coverage](https://img.shields.io/codecov/c/github/ruchernchong/quotely?style=flat-square&logo=codecov&logoColor=white&label=coverage)](https://codecov.io/gh/ruchernchong/quotely)
[![License](https://img.shields.io/github/license/ruchernchong/quotely?style=flat-square&label=license)](LICENSE)

[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![pnpm](https://img.shields.io/badge/pnpm-F69220?style=flat-square&logo=pnpm&logoColor=white)](https://pnpm.io)
[![Vercel AI SDK](https://img.shields.io/badge/Vercel_AI_SDK-000000?style=flat-square&logo=vercel&logoColor=white)](https://ai-sdk.dev/)
[![Vercel AI Gateway](https://img.shields.io/badge/Vercel_AI_Gateway-000000?style=flat-square&logo=vercel&logoColor=white)](https://vercel.com/docs/ai-gateway)
[![Nemotron 3.5 Lightning](https://img.shields.io/badge/Nemotron_3.5_Lightning-76B900?style=flat-square&logo=nvidia&logoColor=white)](https://vercel.com/ai-gateway/models)

A motivational quote generator built with TypeScript and pnpm, powered by Vercel AI SDK. Automatically generates and stores
inspirational quotes with AI-generated titles.

## ✨ Features

- 🤖 AI-powered quote generation using free-tier models on Vercel AI Gateway, with automatic fallbacks
- 🎨 **Advanced variety system** - 7,200 unique combinations (20 themes × 12 tones × 10 styles × 3 lengths)
- 📝 Generates both quote text and creative titles
- 💾 Dual storage: JSON + organized Markdown files
- 📅 Automatic organization by date (`quotes/yyyy/mm/`)
- 🔄 Smart duplicate handling - replaces quotes for same day
- 🔐 **Keyless** - No AI API key: GitHub Actions OIDC → Vercel Trusted Sources → AI Gateway via Vercel OIDC
- ⚙️ Automated daily commits via GitHub Actions
- 🎯 Modular, maintainable architecture

## 🚀 Quick Start

### Daily automation (keyless)

The daily workflow runs in GitHub Actions and commits the quote. The AI call runs in an h3
app on Vercel (`src/server.ts`), which reaches AI Gateway with its own Vercel OIDC token. No API keys are stored anywhere.

One-time setup:

1. **Import this repo into Vercel** as a project. `vercel.ts` builds the h3 app with `VERCEL_EXPERIMENTAL_BACKENDS` and skips deployments for the
   daily quote commits.
2. **Settings → Deployment Protection**: set **All Deployments** (Standard Protection leaves the production domain
   public, so anyone could spend your AI Gateway credits).
3. **Deployment Protection → Trusted Sources → External Services → Add → GitHub Actions**: select this repository
   and allow **Production**.
4. **GitHub repo → Settings → Secrets and variables → Actions → Variables**: add `QUOTE_ENDPOINT` set to the
   production URL of the function, e.g. `https://<project>.vercel.app/api/quote`.

The workflow (`.github/workflows/generate-quote.yml`) requests a GitHub OIDC token (`id-token: write`), calls the
endpoint with it in the `x-vercel-trusted-oidc-idp-token` header, writes the quote files and commits them with the
built-in `GITHUB_TOKEN`.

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

1. **Generate**: Uses Vercel AI SDK with free-tier models (via Vercel AI Gateway, with fallbacks) to create structured quotes (title + text)
    - Randomly selects theme, tone, style, and length from variety system
    - Creates unique, context-rich prompts for maximum creativity
    - Prevents repetitive or generic quotes
2. **Check**: Detects if a quote already exists for today's date
3. **Store/Replace**:
    - **New quote**: Adds to `quotes.json` and creates new markdown file
    - **Existing quote**: Replaces entry in `quotes.json` and updates markdown file (deletes all files matching date
      pattern first)
    - Files stored at `quotes/yyyy/mm/dd-title-slug.md`
4. **Automate**: GitHub Actions runs daily, fetches the quote from the Vercel Function, and commits it

## 🧭 Architecture

GitHub Actions makes the daily commit; a protected Vercel Function makes the AI call. No API keys are stored anywhere.

```mermaid
flowchart LR
  subgraph GitHub
    WF["Generate Quote workflow<br/>daily cron, id-token: write"]
    REPO[("This repo<br/>quotes.json, quotes/")]
  end
  subgraph Vercel
    TS["Deployment Protection<br/>Trusted Sources: this repo only"]
    FN["h3 app<br/>GET /api/quote"]
    GW["AI Gateway<br/>auth: Vercel OIDC"]
  end
  WF -- "GitHub OIDC token" --> TS --> FN --> GW --> M["Nemotron 3.5 Lightning<br/>fallbacks: Flint, Qwen"]
  WF -- "commit via GITHUB_TOKEN" --> REPO
```

```mermaid
sequenceDiagram
  participant W as Workflow
  participant G as GitHub OIDC
  participant F as h3 app (Vercel)
  participant A as AI Gateway
  participant R as Repo
  W->>G: Request ID token
  G-->>W: ID token
  W->>F: GET with x-vercel-trusted-oidc-idp-token
  Note over F: Trusted Sources check
  F->>A: generateObject (Vercel OIDC)
  A-->>F: Title and text
  F-->>W: JSON quote
  W->>W: Write quote files
  W->>R: git push via GITHUB_TOKEN
```

## 🏗️ Project Structure

```
vercel.ts                  # Vercel project configuration (@vercel/config)
src/
├── server.ts              # h3 app on Vercel: GET / service info, GET /api/quote via AI Gateway (OIDC)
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

- **First run of the day**: Creates new quote and commits
- **Subsequent runs**: Replaces existing quote and commits
- Each run creates a commit with message `chore: update quote [skip ci]`

**Additional workflows:**

`.github/workflows/ci.yml` runs tests with coverage on pull requests and pushes to `main`, uploading results to Codecov. `.github/workflows/release.yml` runs `semantic-release` after CI succeeds on `main`.

## 📦 Releases

Semantic-release keeps project versions, changelog entries, and GitHub releases in sync with Conventional Commits.

- `.github/workflows/ci.yml` runs `pnpm test:coverage` on pull requests and pushes to `main`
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
- [Vercel AI Gateway](https://vercel.com/docs/ai-gateway) - Unified model access (free-tier Nemotron with fallbacks by default)
- [Zod](https://zod.dev) - Schema validation


**Utilities:**

- [date-fns](https://date-fns.org) - Date formatting
- [slugify](https://github.com/simov/slugify) - String slugification

**Code Quality:**

- [Biome](https://biomejs.dev) - Fast formatter and linter
- [Husky](https://typicode.github.io/husky/) - Git hooks
- [lint-staged](https://github.com/lint-staged/lint-staged) - Pre-commit file linting
- [commitlint](https://commitlint.js.org/) - Commit message validation
