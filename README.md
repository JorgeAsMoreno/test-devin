# People Admin

Internal frontend application for the People team: employee/user management with
search, filtering, sorting, server-side pagination, details and CRUD.

This repository is **frontend only**. The backend lives in a separate repository
and will run on AWS Lambda. See [`docs/architecture.md`](docs/architecture.md).

## Requirements

- Node.js >= 20.17

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

The app runs at http://localhost:3000.

## Scripts

| Script                 | Purpose                                  |
| ---------------------- | ---------------------------------------- |
| `npm run dev`          | Development server                       |
| `npm run build`        | Production build                         |
| `npm start`            | Serve the production build               |
| `npm run lint`         | ESLint (type-aware, no warnings allowed) |
| `npm run typecheck`    | `tsc --noEmit`                           |
| `npm run format`       | Prettier write                           |
| `npm run format:check` | Prettier check                           |
| `npm run verify`       | format:check + lint + typecheck + build  |

`npm run verify` is what CI runs; a pre-commit hook (husky + lint-staged) runs
ESLint and Prettier on staged files.

## Environment variables

Copy `.env.example` to `.env.local`. Variables prefixed with `NEXT_PUBLIC_` are
inlined into the browser bundle — never put secrets in them. Everything else is
server-only and is read exclusively by Route Handlers.

## Conventions

- No `src/` directory.
- Server Components by default; `"use client"` only where interactivity requires it.
- Server state in TanStack Query, URL state in search params, global UI state in
  Zustand, everything else in React local state.
- Route Handlers are a thin security/proxy layer, never a second backend.
