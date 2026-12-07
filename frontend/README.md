# TeseraVR – Frontend

Frontend for the TeseraVR VR headset store. All commands below run from this `frontend/` folder.

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS v4 · React Router · TanStack Query · Zustand · React Hook Form + Zod · three.js (React Three Fiber) · Vitest · MSW

## Getting started

Requires **Node 24** (any of `^22.22`, `^24`, `>=26` works). With nvm: `nvm use`.

```bash
cd frontend
npm ci                      # install exact versions from package-lock.json
cp .env.example .env.local  # local settings (git-ignored)
npm run dev                 # http://localhost:5173
```

## Scripts

| Command                | What it does                                  |
| ---------------------- | --------------------------------------------- |
| `npm run dev`          | Start the dev server                          |
| `npm run build`        | Type-check and build for production (`dist/`) |
| `npm run preview`      | Serve the production build locally            |
| `npm run typecheck`    | Type-check only                               |
| `npm run lint`         | Lint with oxlint                              |
| `npm run format`       | Format all files with Prettier                |
| `npm run format:check` | Check formatting (used in CI)                 |
| `npm test`             | Run tests in watch mode                       |
| `npm run test:run`     | Run tests once (used in CI)                   |

CI (`.github/workflows/frontend-ci.yml` at the repo root) runs lint, format check, typecheck, tests and build on every pull request. Run them locally before pushing.

## Environment variables

Defined in `.env.example`. Never commit real `.env` files; they are git-ignored.

| Variable            | Purpose                                            |
| ------------------- | -------------------------------------------------- |
| `VITE_API_URL`      | Backend API base URL (default `/api`)              |
| `VITE_ENABLE_MOCKS` | `true` to serve the API from MSW mocks in dev only |

## Folder structure

```
public/              static files served as-is (3D models in public/models)
src/
  app/               App root, providers, router
  assets/            images and fonts imported by code
  components/
    ui/              reusable building blocks (Button, Input, Modal…)
    layout/          Header, Footer, page layouts
    common/          shared composites (loaders, error states…)
  features/          one folder per domain: products, product-viewer, cart,
                     checkout, auth, account (each with api/, components/, …)
  pages/             route-level components that compose features
  hooks/             shared hooks
  lib/               api client, query client, utilities
  config/            env access and app constants
  mocks/             MSW handlers for the mock API
  styles/            global CSS and Tailwind theme
  test/              test setup and helpers
  types/             shared TypeScript types
```

Import from `src` with the `@/` alias, e.g. `import { cn } from '@/lib/cn'`.
