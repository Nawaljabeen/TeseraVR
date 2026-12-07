# Frontend Updates & AI Alignment Notes

## Purpose & Protocol

- Read this file before starting frontend work to stay aligned on current architecture, conventions, and recent changes.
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
- `.env.local` is git-ignored; keep environment variable templates in `frontend/.env.example` (`VITE_API_URL`, `VITE_ENABLE_MOCKS`).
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

### 2026-12-07 — Frontend Skeleton & Shared AI Notes Baseline

- **Author / Model:** Team / Gemini 4 Neon (High)
- **Branch:** `frontend_s_a`
- **Summary:** Initialized shared AI alignment notes alongside the frontend project skeleton (`55e6cacc`), which provides Vite + React 19 + TypeScript, folder scaffolding, dependencies, tooling config, and GitHub Actions CI with no app features implemented yet.
- **Key Files:** `frontend/AINotes/frontend-updates.md`, `frontend/package.json`, `frontend/README.md`, `.github/workflows/frontend-ci.yml`
- **Decisions / Gotchas:** All `npm` scripts run from `frontend/`; CI validates `lint`, `format:check`, `typecheck`, `test:run`, and `build`.
- **Next / Follow-ups:** Implement core layout, routing, mock handlers, and initial feature modules.
