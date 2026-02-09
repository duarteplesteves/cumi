# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Technology Stack

Turborepo monorepo using Bun (`packageManager: bun@1.3.8`) as runtime and package manager.

- **Backend**: Elysia (HTTP server) with REST routes + tRPC (minimal, mostly scaffolding)
- **Frontend**: React with TanStack Router (web) and React Native with Expo (mobile)
- **Database**: PostgreSQL with Drizzle ORM
- **Authentication**: Better-Auth with email/password, magic link, and Google OAuth
- **API Docs**: OpenAPI/Swagger via `@elysiajs/openapi`
- **Code Quality**: Biome via Ultracite preset, Husky pre-commit hooks

## Development Commands

```bash
bun dev              # start all apps (server, web, native)
bun dev:server       # backend only (port 3000)
bun dev:web          # web only (port 3001)
bun dev:native       # expo/react native only

bun build            # build all
bun check-types      # typecheck all workspaces
bun check            # biome lint+format with auto-fix

bun db:start         # start postgres via docker (detached)
bun db:push          # push schema changes (dev)
bun db:generate      # generate migration files
bun db:migrate       # apply migrations
bun db:studio        # drizzle studio UI
bun db:stop          # stop docker containers
bun db:down          # stop + remove docker containers

bun test             # run tests (bun's built-in runner, --pass-with-no-tests)
```

## Architecture

### Monorepo Structure

**Apps** (`apps/`):
- `server` — Elysia HTTP server hosting REST routes, tRPC, Better-Auth, OpenAPI
- `web` — React SPA with TanStack Router, TailwindCSS, shadcn/ui
- `native` — React Native mobile app with Expo, UniWind

**Packages** (`packages/`):
- `@cumi/api` — tRPC router definitions (minimal: healthCheck, privateData)
- `@cumi/auth` — Better-Auth config shared across server and clients
- `@cumi/db` — Drizzle ORM setup, schema definitions, database utilities
- `@cumi/email` — Email templates (React Email) and sending via Resend
- `@cumi/shared` — Shared constants, schemas, types, and utilities
- `@cumi/config` — Shared configs (TypeScript, Biome)
- `@cumi/env` — Environment variable management

### Request Flow

1. Elysia server (`apps/server/src/index.ts`) receives requests
2. `/api/auth/*` → Better-Auth handler
3. `/api/households/**`, `/api/cart` → Elysia REST routes (primary API)
4. `/trpc/*` → tRPC fetch adapter (minimal, mostly scaffolding)
5. REST routes use `betterAuthPlugin` macro (`.auth: true`) for session injection
6. Drizzle ORM for database access

### Hybrid API Pattern

Most business logic lives in **Elysia REST modules** (`apps/server/src/modules/`), not tRPC. Each module follows a 3-file pattern:

- `model.ts` — Zod schemas grouped by operation (e.g., `HouseholdModel.create.body`)
- `service.ts` — Class-based singleton with DB queries/transactions
- `index.ts` — Elysia routes: validation, access checks, delegates to service

**Modules:**
- `households/` — CRUD for households (`/api/households`)
- `products/` — Products scoped to household (`/api/households/:householdId/products`)
- `needed-products/` — Shopping list (`/api/households/:householdId/needed-products`)
- `acquisitions/` — Purchase records with pagination (`/api/households/:householdId/acquisitions`)
- `cart/` — Aggregated shopping cart across all user households (`/api/cart`)
- `_helpers.ts` — `checkHouseholdAccess`, `checkHouseholdAdmin`, `NotFoundError`, `ForbiddenError`, `onError`

**Route auth pattern**: Routes use `.auth: true` macro from `betterAuthPlugin` which resolves `user` and `session` into context or returns 401.

**Validation**: Zod schemas in `model.ts` files. Use `z.uuidv7()` for ID validation.

**Transactions**: Used in services for multi-step mutations (e.g., create household + add creator as admin, record acquisition + remove from needed list).

**Access checks** (`checkHouseholdAccess`) stay in route `index.ts` — authorization is request-level, not data-level. Services remain reusable from tRPC/background jobs.

### Authentication

- Config in `packages/auth/src/index.ts`
- Drizzle adapter with plural table names and snake_case casing
- Bun's native password hashing (not bcrypt)
- Session expiry: 7 days, cookie cache: 5 minutes
- Trusted deep link schemes: `cumi://`, `mybettertapp://`, `exp://`
- Elysia plugin at `apps/server/src/http/plugins/better-auth.ts` — provides `.auth` macro and OpenAPI schema generation

### Database Schema

- Drizzle ORM with `casing: "snake_case"` in drizzle config (automatic column name conversion)
- All IDs use UUIDv7 via `Bun.randomUUIDv7()`
- Relations defined with Drizzle's `relations()` API
- Cascade deletion on foreign keys where appropriate
- Reusable timestamp helpers in `packages/db/src/utils.ts` (`$onUpdate` for updatedAt)
- Key tables: users, sessions, accounts, verifications (auth), households, household_members (roles: member/admin), products, needed_products, acquisitions

### Environment

Variables loaded from `apps/server/.env`. The DB package references it via relative path in `drizzle.config.ts`.

Required: `DATABASE_URL`, `CORS_ORIGIN`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `RESEND_API_KEY`, `EMAIL_FROM`

## Code Style

- Biome config extends Ultracite (`biome.jsonc`): prefer `type` over `interface`, `Bun` is a global
- Pre-commit hook: runs `bun test`, then formats staged files with `ultracite fix` and re-stages
- Use `for...of` over `.forEach()`, arrow functions for callbacks, `const` by default
- No barrel files except in package entry points (where `biome-ignore` is used)

## Common Workflows

### Adding a REST Module

1. Create module dir in `apps/server/src/modules/<name>/`
2. Create `model.ts` — Zod schemas grouped in a `<Name>Model` export
3. Create `service.ts` — class with DB queries, export singleton instance
4. Create `index.ts` — Elysia routes using `betterAuthPlugin`, `.auth: true`, access checks from `_helpers.ts`, delegates to service
5. Register route via `.use()` in `apps/server/src/index.ts`
6. Add OpenAPI metadata (detail, summary, description, tags) to route handlers

### Adding a tRPC Procedure

1. Define in `packages/api/src/routers/` using `publicProcedure` or `protectedProcedure`
2. Access DB via `import { db } from "@cumi/db"`
3. Type safety flows automatically to clients via `AppRouter` export

### Modifying Database Schema

1. Update schema in `packages/db/src/schema/`
2. Export new tables/relations from `packages/db/src/schema/index.ts`
3. `bun db:generate` → `bun db:migrate` (or `bun db:push` for dev)

### Working with Emails

1. Create template in `packages/email/src/templates/`
2. Export from `packages/email/src/index.ts`
3. Use `sendEmail()` utility to send
