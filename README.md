# React + Vite Starter Template

A production-ready starting point for React single-page apps.

| Concern      | Choice                                                   |
| ------------ | -------------------------------------------------------- |
| Build / dev  | Vite 8                                                   |
| Language     | TypeScript 6 (strict)                                    |
| UI           | React 19, Tailwind CSS v4                                |
| Routing      | React Router (data router, lazy routes)                  |
| Server state | TanStack Query                                           |
| Client state | Zustand                                                  |
| HTTP         | Axios (shared instance + interceptors)                   |
| Forms        | React Hook Form + Zod                                    |
| Testing      | Vitest, Testing Library, MSW                             |
| Quality      | ESLint (type-aware), Prettier (+ Tailwind class sorting) |

## Getting started

```bash
pnpm install
cp .env.example .env.local   # optional, see "Environment variables"
pnpm dev
```

Requires Node 24+ (see `.nvmrc`) and pnpm.

## Scripts

| Script               | Description                              |
| -------------------- | ---------------------------------------- |
| `pnpm dev`           | Start the dev server                     |
| `pnpm build`         | Type-check and build for production      |
| `pnpm preview`       | Preview the production build             |
| `pnpm typecheck`     | Run the TypeScript compiler              |
| `pnpm lint`          | Lint with ESLint (`lint:fix` to fix)     |
| `pnpm format`        | Format with Prettier (`format:check` CI) |
| `pnpm test`          | Run tests in watch mode                  |
| `pnpm test:run`      | Run tests once                           |
| `pnpm test:coverage` | Run tests with coverage                  |

## Project structure

```
src/
├── app/                 # App shell: providers, router, query client, feature registry
├── components/
│   ├── layout/          # Root layout, error screens, theme toggle
│   └── ui/              # Reusable, app-agnostic UI primitives
├── features/            # Self-contained features (auto-discovered)
│   └── todos/           # Example feature — safe to delete
├── hooks/               # Shared hooks
├── lib/                 # api-client, env, errors, utils
├── mocks/               # MSW setup (handlers collected from features)
├── pages/               # App-level pages (home, 404)
├── stores/              # Global Zustand stores
├── test/                # Test setup, MSW server, render helpers
└── types/               # Shared types
```

The `@/` import alias maps to `src/`.

## Features

Each folder in `src/features/` owns its API calls, components, pages, schemas, mocks and tests:

```
features/<name>/
├── api/                 # HTTP calls, queryOptions + key factory, mutation hooks
├── components/
├── mocks/handlers.ts    # MSW handlers (named export `handlers`), optional
├── pages/
├── schemas.ts           # Zod schemas + inferred types
└── feature.ts           # Registers routes and nav items (default export)
```

`feature.ts` files and `mocks/handlers.ts` files are discovered with `import.meta.glob`, so **adding or removing a feature needs no changes outside its folder.**

### Removing the example

```bash
rm -rf src/features/todos
```

Nothing else needs to change. The router, nav and mocks simply stop including it.

### Adding a feature

1. Create `src/features/<name>/feature.ts`:

   ```ts
   import type { FeatureModule } from '@/types/feature';

   const feature: FeatureModule = {
     routes: [
       {
         path: 'projects',
         lazy: async () => ({ Component: (await import('./pages/projects-page')).ProjectsPage }),
       },
     ],
     nav: [{ to: '/projects', label: 'Projects' }],
   };

   export default feature;
   ```

2. Build the page, API calls and components inside the folder. Use `src/features/todos` as a reference.

Features should not import from other features. Move shared code to `components/`, `hooks/`, `lib/` or `stores/`.

## Conventions

- **Server vs client state:** data from the API lives in TanStack Query. Zustand is only for client state (theme, UI toggles, auth session). Never copy query data into a store.
- **Queries:** define `queryOptions()` and a key factory per feature (`api/queries.ts`) and reuse them for `useQuery`, prefetching and cache updates.
- **HTTP:** always use `apiClient` from `@/lib/api-client`. Errors are normalised to `ApiError` (with `status`). Add auth headers or token refresh in its interceptors.
- **Validation:** Zod schemas validate forms, API responses and env vars. Derive types with `z.infer` instead of writing them by hand.
- **Forms:** React Hook Form with `zodResolver`. `Input` accepts `ref` directly (React 19), so `register()` works out of the box.
- **Styling:** Tailwind utilities. Merge classes with `cn()`. Design tokens live in `@theme` in `src/index.css`. Dark mode is class-based (`dark:` variant).
- **Errors:** route errors render `RouteError`; anything outside the router falls back to `ErrorFallback`.

## Environment variables

Defined and validated in `src/lib/env.ts`. The app fails fast at startup if they are invalid.

| Variable            | Default | Description                            |
| ------------------- | ------- | -------------------------------------- |
| `VITE_API_URL`      | `/api`  | Base URL for `apiClient`               |
| `VITE_ENABLE_MOCKS` | `false` | Serve API requests from MSW (dev only) |

`.env.development` (committed) enables mocks for `pnpm dev`, so the app runs without a backend. Override locally in `.env.development.local` (git-ignored). When adding a variable, update `env.ts`, `src/vite-env.d.ts` and `.env.example`.

Mocks are never included in production builds.

## Testing

- Tests sit next to the code they cover (`*.test.ts(x)`).
- `renderWithProviders` from `@/test/test-utils` wraps components in a fresh `QueryClient` and an in-memory router, and returns a `user` from `user-event`.
- Network calls are served by the same MSW handlers used in development. Override per test with `server.use(...)`. Unhandled requests fail the test.
