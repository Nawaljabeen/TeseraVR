# Frontend Updates & AI Alignment Notes

## Purpose & Protocol

- Read this file before starting frontend work to stay aligned on current architecture, conventions, and recent changes.
- Read and follow `AINotes/rules.md` (standing team rules). Add any new rule the user gives you there.
- Add a new dated entry at the top of **Update Log** (newest first) after meaningful frontend changes (features, shared UI components, routes, API/MSW contracts, state stores, theme/styling, dependencies, or tooling).
- Keep entries concise: what changed, key files touched, architectural decisions/gotchas, and open follow-ups.
- Before pushing, run `npm run lint`, `npm run format:check`, `npm run typecheck`, `npm run test:run`, and `npm run build` in `frontend/` (matching `.github/workflows/frontend-ci.yml`).

## Current Baseline

- **Project:** TeseraVR VR headset store frontend (`frontend/`)
- **Active branch:** `frontend_s_a`
- **Stack:** React 19, TypeScript, Vite 8, Tailwind CSS v4, React Router 8, TanStack Query 5, Zustand 5, Axios, React Hook Form + Zod 4, Three.js / React Three Fiber + Drei, Motion, Embla Carousel, Lucide React, Sonner, Vitest + Testing Library, MSW 3
- **Tooling:** `oxlint`, Prettier (`semi: false`, `singleQuote: true`, `trailingComma: "all"`, `printWidth: 100`, `prettier-plugin-tailwindcss`), Node 24 (`.nvmrc`)
- **Structure & Alias:** `src/app/`, `src/components/{ui,layout,common}/`, `src/features/{products,product-viewer,cart,checkout,auth,account}/`, `src/pages/`, `src/hooks/`, `src/lib/`, `src/config/`, `src/mocks/`, `src/styles/`, `src/test/`, `src/types/`, `public/models/`; `@/` maps to `src/`.

## Conventions & Guardrails

- LF line endings are enforced via `frontend/.gitattributes`.
- All `.env` and `.env.*` files are git-ignored except `frontend/.env.example`, which holds the variable templates (`VITE_API_URL`, `VITE_ENABLE_MOCKS`). Never commit real env files.
- `.github/workflows/` is the only thing outside `frontend/` (GitHub only reads workflows from the repo root).
- Prettier checks all files under `frontend/` (including `AINotes/*.md`) in CI via `npm run format:check`.

## Entry Template

```markdown
### YYYY-MM-DD — Short Title

- **Author / Model:** Name / Model
- **Branch:** `branch-name`
- **Summary:** Brief description of what was added or changed.
- **Key Files:** `src/...`
- **Decisions / Gotchas:** Important conventions, contracts, or caveats.
- **Next / Follow-ups:** Open items or next steps.
```

## Update Log

### 2026-12-07 08:01 (UTC-8) — F2: Setup Guardrails

- **Author / Model:** MabbiF / Claude Opus 5.5
- **Date:** 2026-12-07 08:01 UTC-8
- **Branch:** `frontend_s_a`
- **Commit:** `F2: Setup Guardrails` (on top of `F1: Setup`, `18d2b08`)
- **Summary:** Added `AINotes/rules.md`, the standing team rules every model must follow, and linked it from Purpose & Protocol above. Guardrails placed in F2:
  1. Date every AINotes update and note the commit it was written on top of.
  2. Record every new rule the user gives in `rules.md` right away.
  3. Frontend code lives in `frontend/`; the repo root holds only repo-level files.
  4. Do only what was asked (a skeleton request means deps, config and empty folders only).
  5. Read the whole `AINotes/` folder before starting any session.
- **Key Files:** `frontend/AINotes/rules.md`, `frontend/AINotes/frontend-updates.md`
- **Decisions / Gotchas:** `rules.md` is the source of truth; this list is a snapshot as of F2. Rules are numbered and never renumbered or deleted (retired rules are struck through).
- **Next / Follow-ups:** Add new rules to `rules.md` as the user gives them.

### 2026-12-07 07:57 (UTC-8) — Dependency/API Gotchas From the Skeleton Setup

- **Author / Model:** MabbiF / Claude Opus 5.5
- **Date:** 2026-12-07 07:57 UTC-8
- **Branch:** `frontend_s_a`
- **Commit:** `F2: Setup Guardrails` (on top of `F1: Setup`, `18d2b08`)
- **Summary:** No code changes. Records version-specific API differences found while building the skeleton (`55e6cacc`). Several installed packages are newer majors than most models know, so code from memory may fail typecheck.
- **Key Files:** `frontend/vite.config.ts`, `frontend/src/main.tsx`, `frontend/src/test/setup.ts`, `frontend/tsconfig.app.json`, `frontend/package.json`
- **Decisions / Gotchas:**
  - **MSW 3:** the option is `onUnhandledFrame`, not `onUnhandledRequest`. The worker script is served by the `msw/vite` plugin (`mode: 'worker-only'`, `apply: 'serve'`, so dev only). Do not run `msw init` or commit `mockServiceWorker.js`. Mocks start only when `VITE_ENABLE_MOCKS=true` in dev; handlers live in `src/mocks/handlers.ts` and are shared with the Vitest server.
  - **React Router 8:** import from `react-router` (there is no `react-router-dom`); `RouterProvider` comes from `react-router/dom`.
  - **TypeScript 7:** `baseUrl` is gone; `paths` (`@/*`) resolve relative to `tsconfig.app.json`. Keep it in sync with `resolve.alias` in `vite.config.ts`.
  - **Vitest 5:** globals are off. Import `describe/it/expect` from `vitest`. `src/test/setup.ts` calls RTL `cleanup()` itself. `passWithNoTests` is on.
  - **Node:** `engines` is `^22.22.0 || ^24.0.0 || >=26.0.0` (React Router needs ≥22.22; Vitest excludes odd majors) and `.npmrc` sets `engine-strict=true`, so `npm ci` fails on other Node versions by design.
  - **Bundle size:** three.js + Drei is about 1 MB minified. Load the 3D viewer only via a lazy route or `React.lazy`, never from a shared or eagerly imported module.
- **Next / Follow-ups:** None from this entry.

### 2026-12-07 — Frontend Skeleton & Shared AI Notes Baseline

- **Author / Model:** Team / Gemini 4 Neon (High)
- **Branch:** `frontend_s_a`
- **Summary:** Initialized shared AI alignment notes alongside the frontend project skeleton (`55e6cacc`), which provides Vite + React 19 + TypeScript, folder scaffolding, dependencies, tooling config, and GitHub Actions CI with no app features implemented yet.
- **Key Files:** `frontend/AINotes/frontend-updates.md`, `frontend/package.json`, `frontend/README.md`, `.github/workflows/frontend-ci.yml`
- **Decisions / Gotchas:** All `npm` scripts run from `frontend/`; CI validates `lint`, `format:check`, `typecheck`, `test:run`, and `build`.
- **Next / Follow-ups:** Implement core layout, routing, mock handlers, and initial feature modules.
