# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Technology Stack

Turborepo monorepo using Bun (`packageManager: bun@1.3.1`) as runtime and package manager.

- **Backend**: Elysia (HTTP server) + tRPC (type-safe API layer)
- **Frontend**: React with TanStack Router (web) and React Native with Expo (mobile)
- **Database**: PostgreSQL with Drizzle ORM
- **Authentication**: Better-Auth with email/password, magic link, and Google OAuth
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

bun test             # run tests (pre-commit hook runs this)
```

## Architecture

### Monorepo Structure

**Apps** (`apps/`):
- `server` — Elysia HTTP server hosting tRPC API + Better-Auth endpoints
- `web` — React SPA with TanStack Router, TailwindCSS, shadcn/ui
- `native` — React Native mobile app with Expo, NativeWind

**Packages** (`packages/`):
- `@cumi/api` — tRPC router definitions and procedures
- `@cumi/auth` — Better-Auth config shared across server and clients
- `@cumi/db` — Drizzle ORM setup, schema definitions, database utilities
- `@cumi/email` — Email templates (React Email) and sending via Resend
- `@cumi/shared` — Shared constants, schemas, types, and utilities

### Request Flow

1. Elysia server (`apps/server/src/index.ts`) receives requests
2. `/api/auth/*` → Better-Auth handler; `/trpc/*` → tRPC fetch adapter
3. tRPC router (`packages/api/src/routers/index.ts`) dispatches to procedures
4. Session extracted from headers via Better-Auth (`packages/api/src/context.ts`)
5. `publicProcedure` or `protectedProcedure` (throws `UNAUTHORIZED` if no session) executes business logic
6. Drizzle ORM for database access

### Authentication

- Config in `packages/auth/src/index.ts`
- Drizzle adapter with plural table names and snake_case casing
- Email/password (Bun's built-in password hashing), magic link, Google OAuth
- Expo plugin for mobile support
- Session context auto-injected into tRPC context

### Database Schema

- Drizzle ORM with snake_case column naming
- All IDs use UUIDv7 (`bun.randomUUIDv7()`)
- Relations defined with Drizzle's `relations()` API
- Cascade deletion on foreign keys where appropriate
- Key tables: users, sessions, accounts, verifications (auth), households, household_members (roles: member/admin), products (scoped to households)

### Environment

Variables loaded from `apps/server/.env`. The DB package references it via relative path in `drizzle.config.ts`.

Required: `DATABASE_URL`, `CORS_ORIGIN`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `RESEND_API_KEY`, `EMAIL_FROM`

## Code Style

- Biome config extends Ultracite (`biome.jsonc`): prefer `type` over `interface`, `Bun` is a global
- Pre-commit hook: runs `bun test`, then formats staged files with `ultracite fix` and re-stages
- Use `for...of` over `.forEach()`, arrow functions for callbacks, `const` by default
- No barrel files except in package entry points (where `biome-ignore` is used)

## Common Workflows

### Adding a tRPC Procedure

1. Define in `packages/api/src/routers/` using `publicProcedure` or `protectedProcedure`
2. Access DB via `import { db } from "@cumi/db"`
3. Type safety flows automatically to clients via `AppRouter` export

### Modifying Database Schema

1. Update schema in `packages/db/src/schema/`
2. `bun db:generate` → `bun db:migrate` (or `bun db:push` for dev)

### Working with Emails

1. Create template in `packages/email/src/templates/`
2. Export from `packages/email/src/index.ts`
3. Use `sendEmail()` utility to send
