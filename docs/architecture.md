# Architecture

Frontend-only application for the People team. The backend lives in a separate
repository and will eventually run on AWS Lambda. **No backend business logic,
persistence or infrastructure belongs in this repository.**

## Layers

```
app/       routing, layouts, composition (React Server Components by default)
features/  vertical slices (users, auth, ...): api, components, hooks, model
shared/    UI primitives, HTTP client, query setup, stores, utils, types
mocks/     mock backend (MSW), wired in through the HTTP layer only
```

### Dependency rules

These are enforced by ESLint (`no-restricted-imports` in `eslint.config.mjs`):

| From        | May import                                                  |
| ----------- | ----------------------------------------------------------- |
| `app/`      | `features/`, `shared/`                                      |
| `features/` | `shared/`, other features via their public API (`index.ts`) |
| `shared/`   | nothing from `app/`, `features/` or `mocks/`                |
| `mocks/`    | consumed by the HTTP layer in development and tests only    |

## Data boundary

Today:

```
UI -> feature hook -> TanStack Query -> feature API -> HTTP client -> mock (MSW)
```

Later, without touching the UI:

```
UI -> feature hook -> TanStack Query -> feature API -> HTTP client
      -> optional Next.js proxy Route Handler -> external backend -> Lambda
```

The UI never knows which of the three it is talking to.

## Next.js API boundary

Route Handlers exist **only** as a thin security/proxy layer: setting and
clearing the HttpOnly session cookie, exposing the current session, and
forwarding authenticated requests to the external backend. They contain no
business logic, no data access and no domain rules.

## State

| Kind            | Owner                                       |
| --------------- | ------------------------------------------- |
| Server state    | TanStack Query                              |
| URL state       | search params (page, search, sort, filters) |
| Global UI state | Zustand (sidebar, table preferences, theme) |
| Local state     | React `useState` / `useReducer`             |

Server state is never mirrored in Zustand, and Zustand is never used as an API
cache.

## Rendering

Server Components are the default; `"use client"` is added only for
interactivity, hooks, TanStack Query, Zustand or browser APIs. Employee data is
never statically generated: list and detail pages are server-rendered with a
prefetched, hydrated query. Rarely-changing catalogs (departments, roles) may
use ISR.

## Types

Contracts (`*.contract.ts`, Zod schemas) describe what travels over the wire;
domain models describe what the app uses; mappers convert between them so a
backend field rename stays a one-line change. Errors are a discriminated union,
not free-form strings.

## Authorization

The frontend hides actions the user cannot perform. It does not enforce
anything: every permission decision is made and re-checked by the backend.
