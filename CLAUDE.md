# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Technology Stack

This is a Turborepo monorepo using Bun as the runtime and package manager. The stack includes:

- **Runtime**: Bun
- **Monorepo**: Turborepo with workspace packages
- **Backend**: Elysia (HTTP server) + tRPC (type-safe API layer)
- **Frontend**: React with TanStack Router (web) and React Native with Expo (mobile)
- **Database**: PostgreSQL with Drizzle ORM
- **Authentication**: Better-Auth with email/password, magic link, and Google OAuth
- **Code Quality**: Biome for linting/formatting, Husky for git hooks

## Development Commands

### Starting Development Servers
- `bun dev` - Start all apps (server, web, native) concurrently
- `bun dev:server` - Start only the backend server (port 3000)
- `bun dev:web` - Start only the web app (port 3001)
- `bun dev:native` - Start only the Expo/React Native app

### Database Operations
- `bun db:start` - Start PostgreSQL via Docker Compose (detached)
- `bun db:watch` - Start PostgreSQL via Docker Compose (attached, with logs)
- `bun db:push` - Push schema changes to database (development)
- `bun db:generate` - Generate migration files from schema changes
- `bun db:migrate` - Apply migrations to database
- `bun db:studio` - Open Drizzle Studio to browse database
- `bun db:stop` - Stop Docker containers
- `bun db:down` - Stop and remove Docker containers

### Building and Type Checking
- `bun build` - Build all packages and apps
- `bun check-types` - Run TypeScript type checking across all workspaces
- `bun check` - Run Biome linting and formatting (with auto-fix)

## Architecture

### Monorepo Structure

The codebase is organized as a monorepo with three main categories:

**Apps** (in `apps/`):
- `server` - Elysia HTTP server that hosts both tRPC API and Better-Auth endpoints
- `web` - React SPA with TanStack Router and TailwindCSS
- `native` - React Native mobile app using Expo

**Packages** (in `packages/`):
- `@shopping-list/api` - tRPC router definitions and procedures
- `@shopping-list/auth` - Better-Auth configuration shared across server and clients
- `@shopping-list/db` - Drizzle ORM setup, schema definitions, and database utilities
- `@shopping-list/email` - Email templates (React Email) and sending utilities (Resend)

### Request Flow

1. **HTTP Layer**: Elysia server (`apps/server/src/index.ts`) handles incoming requests
2. **Routing**:
   - `/api/auth/*` → Better-Auth handler for authentication
   - `/trpc/*` → tRPC fetch adapter for API calls
3. **tRPC Layer**: Request passes through tRPC router (`packages/api/src/routers/index.ts`)
4. **Context Creation**: Session is extracted from request headers via Better-Auth (`packages/api/src/context.ts`)
5. **Procedures**: Either `publicProcedure` or `protectedProcedure` (requires session) executes business logic
6. **Database Access**: Procedures use Drizzle ORM to interact with PostgreSQL

### Authentication Flow

- Better-Auth is configured in `packages/auth/src/index.ts` with:
  - Drizzle adapter using plural table names and snake_case casing
  - Email/password authentication with Bun's built-in password hashing
  - Magic link authentication using `@shopping-list/email` package
  - Google OAuth
  - Expo plugin for mobile support
- Session context is automatically injected into tRPC context
- Protected procedures throw `UNAUTHORIZED` error if session is missing

### Email System

- Email infrastructure is in `@shopping-list/email` package
- Uses Resend for email delivery and React Email for templates
- All email templates are in `packages/email/src/templates/`
- Shared `sendEmail()` utility for sending any email
- Run `bun dev` in the email package to preview templates
- Templates are reusable across different features (auth, notifications, etc.)

### Database Schema

The database uses Drizzle ORM with snake_case column naming. Key tables:

- **users, sessions, accounts, verifications** - Better-Auth tables for authentication
- **households** - Multi-tenant groups that own products
- **household_members** - Join table with user roles (member/admin)
- **products** - Items in shopping lists, scoped to households

Important patterns:
- All IDs use UUIDv7 (time-ordered UUIDs via `bun.randomUUIDv7()`)
- Relations are explicitly defined with Drizzle's `relations()` API
- Foreign keys use cascade deletion where appropriate
- Unique indexes enforce data integrity (e.g., product names per household)

### Environment Configuration

Environment variables are loaded from `apps/server/.env`. Required variables:
- `DATABASE_URL` - PostgreSQL connection string
- `CORS_ORIGIN` - Allowed origin for CORS (web app URL)
- `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` - For Google OAuth
- `RESEND_API_KEY` - API key for Resend email service (magic links)
- `EMAIL_FROM` - Sender email address for magic links (use `onboarding@resend.dev` for testing)

The database package references the server's `.env` file via relative path in `drizzle.config.ts`.

**Setting up Resend for Magic Links:**
1. Sign up at [resend.com](https://resend.com) and get an API key
2. Add `RESEND_API_KEY` to your `.env` file
3. Use `EMAIL_FROM=onboarding@resend.dev` for testing, or verify your own domain for production

## Common Workflows

### Adding a New tRPC Procedure

1. Define the procedure in `packages/api/src/routers/index.ts` (or create a new router file)
2. Use `publicProcedure` or `protectedProcedure` depending on auth requirements
3. Access database via `import { db } from "@shopping-list/db"`
4. Type safety is automatically maintained across server and clients via `AppRouter` type export

### Modifying Database Schema

1. Update schema files in `packages/db/src/schema/`
2. Run `bun db:generate` to create migration files
3. Run `bun db:migrate` to apply migrations (or `bun db:push` for development)
4. Use `bun db:studio` to verify changes visually

### Working with the Web App

- Routes are file-based in TanStack Router
- tRPC client is configured to call the server API
- Better-Auth client handles authentication state
- Uses shadcn/ui components with TailwindCSS

### Working with the Mobile App

- Uses Expo Router for navigation
- tRPC client configured for mobile
- Better-Auth Expo plugin handles authentication with native secure storage
- NativeWind provides TailwindCSS-style styling

### Working with Emails

1. Create a new template in `packages/email/src/templates/`
2. Export it from `packages/email/src/index.ts`
3. Preview it by running `bun dev` in the email package
4. Use the `sendEmail()` utility to send it:

```typescript
import { sendEmail, MyTemplate } from "@shopping-list/email";

await sendEmail({
  to: "user@example.com",
  subject: "My Subject",
  template: MyTemplate({ prop: "value" }),
});
```
