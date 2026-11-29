# 🏛️ CONSTITUTION.md

## Packing Approval — Engineering Constitution

> Last synchronized with the codebase: **November 27, 2026**  
> Rules are binding requirements. Sections labeled **Current implementation** or **Known conformance gaps** describe verified behavior and must not be read as exceptions to those requirements.

---

## 1. Purpose

This document defines the **non-negotiable engineering standards** for the Packing Approval system.

It ensures:

- Consistency across the codebase
- Scalability of architecture
- Predictability for developers and AI systems
- Long-term maintainability

> **All code MUST follow this constitution. Deviations require explicit justification.**

---

## 2. Core Principles

1. **Server-First Architecture**
   - Prefer React Server Components (RSC) for data fetching
   - Minimize client-side logic
   - Use `"use cache"` with `cacheLife()` and `cacheTag()` only for suitable public/cacheable data
   - Keep authenticated and request-specific reads uncached unless an explicit, safe caching design exists

2. **Separation of Concerns**
   - UI, API, Services, and Database layers must remain strictly separated

3. **Single Source of Truth**
   - Business logic lives ONLY in the service layer

4. **Type Safety First**
   - Use Drizzle ORM + Zod validation
   - Infer row types from Drizzle schemas and keep current shared declarations in `/src/types/global.d.ts` and `/src/types/action.d.ts` until the proposed modular migration is deliberately implemented

5. **Minimal Dependencies**
   - Prefer native Next.js and platform features over third-party libraries
   - Every new dependency requires justification

6. **Consistency Over Cleverness**
   - Predictable patterns are preferred over complex abstractions

7. **Accessibility & UX Quality**
   - UI must be accessible, responsive, and consistent (via shadcn/ui)

---

## 3. System Architecture Rules

### 3.1 Layered Architecture

```
Client (UI)
   ↓
API Routes (/api/*)
   ↓
Service Layer (/src/server/services/*)
   ↓
Database (Drizzle ORM via /src/drizzle/*)
```

### 3.2 Strict Rules

- ❌ Components MUST NOT access the database
- ❌ Components MUST NOT contain business logic
- ❌ API routes MUST NOT access the database directly
- ❌ API routes MUST NOT contain business logic
- ✅ API routes MUST call services
- ✅ Services MUST handle all business logic
- ✅ Services are the ONLY application layer allowed to interact with the DB directly
- ✅ User management services call better-auth's `auth.api.*` server API instead of raw account-table mutations
- ✅ Infrastructure exceptions are limited to better-auth's Drizzle adapter configuration in `src/lib/auth/auth.ts` and explicit database tooling such as `src/drizzle/seed.ts`; these exceptions do not permit database access in UI or route handlers

---

## 4. Folder & Naming Conventions

### 4.1 Naming

| Element         | Convention                          | Example                        |
| --------------- | ----------------------------------- | ------------------------------ |
| Components      | PascalCase                          | `CountryCard.tsx`              |
| Hooks           | camelCase with `use`                | `useLocaleSwitcher.ts`         |
| Services        | suffix `.service.ts`                | `country.service.ts`           |
| API routes      | REST naming                         | `/api/countries`               |
| DB schemas      | lowercase/kebab-case, `*.schema.ts` | `packing.schema.ts`            |
| Types           | suffix `.d.ts`                      | `global.d.ts`                  |
| i18n messages   | lowercase JSON                      | `en.json`, `ar.json`           |
| Email messages  | PascalCase JSON                     | `EnEmail.json`, `ArEmail.json` |
| Email templates | PascalCase                          | `VerificationEmail.tsx`        |
| Providers       | PascalCase + `Provider` suffix      | `AppProviders.tsx`             |
| Skeleton        | suffix `Skeleton`                   | `PackingWayFormSkeleton.tsx`   |

New domain schemas MUST use lowercase/kebab-case `*.schema.ts`. The generated better-auth file `auth-schema.ts` is a legacy naming exception until deliberately migrated; it must not be used as the convention for new schemas.

### 4.2 Folder Responsibilities

| Folder                               | Responsibility                                                                        |
| ------------------------------------ | ------------------------------------------------------------------------------------- |
| `/src/app/[locale]`                  | Routing + pages (Next.js App Router, locale segment)                                  |
| `/src/app/[locale]/(auth)`           | Auth pages (sign-in, verify-email, forget/reset password; no sign-up page)            |
| `/src/app/[locale]/(root)`           | Public pages (home, countries, regions, contact) + self-only profile                  |
| `/src/app/[locale]/admin`            | Admin pages (dashboard, countries, regions, categories, packing-ways, history, users) |
| `/src/components`                    | UI components only                                                                    |
| `/src/components/ui`                 | shadcn/ui base components                                                             |
| `/src/components/home`               | Home page sections (hero, stats, how it works, featured, features)                    |
| `/src/components/admin`              | Admin-specific UI components (guard, stats, badges, skeletons)                        |
| `/src/components/admin/sidebar`      | Admin sidebar + navigation                                                            |
| `/src/components/admin/countries`    | Country management components                                                         |
| `/src/components/admin/regions`      | Region management components                                                          |
| `/src/components/admin/categories`   | Category management components (incl. drag & drop reorder)                            |
| `/src/components/admin/packing-ways` | Packing way management components                                                     |
| `/src/components/admin/users`        | User management components (table, dialogs)                                           |
| `/src/components/auth`               | Authentication UI components                                                          |
| `/src/components/layout`             | Header and Footer (in `header/` and `footer/` subfolders)                             |
| `/src/components/profile`            | Profile page components (summary card, info form, password form)                      |
| `/src/components/countries`          | Public country cards, navigation, titles, empty/loading states                        |
| `/src/components/regions`            | Region display and packing/PDF components (detail and list subfolders)                |
| `/src/components/shared`             | Shared utility components (ErrorState, Pagination, FileUploader, images, search)      |
| `/src/components/providers`          | App-level context providers (AppProviders, theme-provider)                            |
| `/src/components/skeleton`           | Loading skeleton components                                                           |
| `/src/server/services`               | Business logic (application DB layer; infrastructure exceptions in Section 3)         |
| `/src/drizzle`                       | DB client, schema, migrations, seed                                                   |
| `/src/lib`                           | Utilities, fetch helpers, validation, errors, auth helpers                            |
| `/src/lib/auth`                      | better-auth server instance + client + permissions                                    |
| `/src/hooks`                         | Client-side React hooks                                                               |
| `/src/i18n`                          | next-intl routing + locale configuration                                              |
| `/src/messages`                      | Translation JSON files (en.json, ar.json)                                             |
| `/src/types`                         | Global TypeScript type definitions (global.d.ts, action.d.ts)                         |
| `/src/constants`                     | App constants (routes, pagination, ban options, markers)                              |
| `/src/emails`                        | React Email templates + email service                                                 |
| `/src/emails/messages`               | Bilingual email message JSONs (EnEmail.json, ArEmail.json)                            |

### 4.3 File Organization Rules

- **API routes** go in `/src/app/api/[resource]/route.ts`
- **Admin API routes** go in `/src/app/api/admin/[resource]/route.ts`
- **Service functions** are exported as named exports from their respective `.service.ts` files
- **Components** are grouped by domain (admin, auth, home, layout, regions, shared)
- **Types** shared across the app go in `/src/types/global.d.ts`
- **Route paths** MUST come from `ROUTES` / `API_ROUTES` in `/src/constants/routes.ts` — never hardcode URLs

---

## 5. Data Flow Rules

### Standard Flow

```
UI → API → Service → Database
```

### Client Mutations Flow

```
UI Component → apiClient (fetchHandler) → API Route → Service → Database
```

### Rules

- ❌ No direct DB calls from UI
- ❌ No bypassing service layer
- ✅ All mutations go through API routes using `fetchHandler`
- ✅ Reads use RSC; only suitable public reads add `use cache`, `cacheLife`, and `cacheTag`
- ✅ Authenticated/admin reads remain request-specific and uncached by default
- ✅ Multipart (image) mutations use the same `fetchHandler` — `FormData` is passed as the body

---

## 6. Database & ORM Rules

### Technology

- **Drizzle ORM** with PostgreSQL (Neon)
- Driver: `@neondatabase/serverless` (NOT `node-postgres`)
- Schema defined in `/src/drizzle/schemas/*.ts` (currently `auth-schema.ts` and `packing.schema.ts`)
- DB client exported from `/src/drizzle/db.ts`
- Migrations live in `/src/drizzle/migrations` (managed by `drizzle-kit`)

### Schema Conventions

| Convention         | Implementation                                                                       |
| ------------------ | ------------------------------------------------------------------------------------ |
| Primary keys       | `serial` for lookup tables, `uuid` for business entities                             |
| Bilingual fields   | Separate `_en` / `_ar` columns (NOT JSON)                                            |
| Timestamps         | `created_at`, `updated_at`, `deleted_at` (timezone-aware, `mode: "date"`)            |
| Soft delete        | `deleted_at IS NULL` for active records                                              |
| Enums              | Use Drizzle `pgEnum` for constrained values (e.g., `packing_action`)                 |
| Relations          | Define with `relations()` in schema file                                             |
| Indexes            | Soft-deletable catalog tables index `deleted_at`; relevant FKs and slugs are indexed |
| Region specifics   | `label_name_en/ar`, `account`, `labels` (`text` array, NOT JSON)                     |
| Unique slugs       | Country: globally unique; Region: unique per country (composite index)               |
| Inferred row types | Exported alongside tables, e.g. `PackingRow = typeof packing.$inferSelect`           |

### Rules

- ❌ No ad hoc SQL strings or untyped query execution
- ✅ Parameterized, typed Drizzle `sql<T>` fragments are allowed for expressions Drizzle's query builder cannot express cleanly (for example, JSON snapshot fallbacks); interpolated values MUST remain parameterized
- ❌ No schema duplication
- ❌ No direct DB access outside services, except the documented better-auth adapter and database-tooling infrastructure
- ✅ Use typed queries via Drizzle
- ✅ Use migrations for all intentional schema changes (`db:generate` during schema development → review SQL → `db:migrate`); generation is not a routine installation step
- ✅ All writes to `updated_at` must be explicit (Drizzle doesn't auto-update)
- ✅ Packing mutations + history logging run inside `db.transaction()`

---

## 7. Soft Delete Convention

Country, Region, and Packing Way implement soft-delete/archive/restore workflows via `deleted_at`. The Categories schema also has `deleted_at`, and category reads filter it, but **no category delete or archive/restore endpoint/UI is implemented**.

> ⚠️ **Exception — users do NOT use `deleted_at`.** User removal is ban-based via better-auth (see Section 14).

### Rules

- ✅ Active records have `deleted_at = NULL`
- ✅ Deleted records have `deleted_at = <timestamp>` (+ `deleted_by_id` where applicable)
- ✅ Active-list and active-detail queries MUST filter `WHERE deleted_at IS NULL`; archive queries deliberately filter `IS NOT NULL`
- ✅ Service functions MUST apply the appropriate active/archive soft-delete filter, including parent-resource filters where required
- ❌ Never hard-delete content in application services — use `UPDATE SET deleted_at = NOW()` for resources with a deletion workflow
- ✅ Deleted Countries, Regions, and Packing Ways are restorable via dedicated `restore` endpoints (which clear `deleted_at`)
- ❌ Do not claim or add a universal archive contract for Categories or Users without an explicit schema/API/product change

### Example

```typescript
// ✅ Correct
const activeCountries = await db
  .select()
  .from(country)
  .where(isNull(country.deleted_at));

// ❌ Wrong — missing soft delete filter
const allCountries = await db.select().from(country);
```

---

## 8. Slug Generation Convention

Slugs are auto-generated from name fields and stored in the DB.

### Rules

- ✅ Generate slugs using `slugify` library in service layer
- ✅ Country slug: `slugify(name_en)` — globally unique
- ✅ Region slug: `slugify(account)` — unique per country (`region_country_slug_unique` composite index)
- ❌ Never accept slugs from client input
- ✅ Slug format: lowercase, hyphenated, trimmed (e.g., `united-states`)

### Implementation

```typescript
import slugify from "slugify";

// Country
const slug = slugify(data.name_en, { lower: true, trim: true });

// Region — slugged from the account identifier
const slug = slugify(data.account, { lower: true, trim: true });
```

---

## 9. Sort Order Convention

Categories use `sort_order` integer for manual ordering.

### Rules

- ✅ New categories get `MAX(sort_order) + 1` computed in service layer
- ❌ Sort order is NOT auto-increment — consumers MUST NOT assume values are contiguous
- ✅ Reorder endpoint accepts batch updates `{ id, sort_order }[]`
- ✅ Default sort is `ASC` by `sort_order`
- ✅ Reorder UI uses `@dnd-kit` drag & drop (`SortableCategoryList`, `CategoriesReorder`)

---

## 10. Ownership Tracking Convention

The `packing` table tracks who created, updated, and deleted each record.

### Fields

| Field           | Type       | Purpose                     |
| --------------- | ---------- | --------------------------- |
| `created_by_id` | FK to user | Who created the packing way |
| `updated_by_id` | FK to user | Who last updated            |
| `deleted_by_id` | FK to user | Who soft-deleted            |

### Rules

- ✅ FK uses `ON DELETE SET NULL` so user deletion doesn't cascade
- ✅ Always pass current user to service functions that modify packing
- ✅ History records store `changed_by_id` FK + text snapshots (`changed_by_name`, `changed_by_email`)

---

## 11. Audit Trail Convention

`packing_history` table stores all changes to packing ways.

### Record Shape

| Field group          | Fields                                                                    |
| -------------------- | ------------------------------------------------------------------------- |
| Denormalized context | `region_id`, `country_id`, `category_id` (all required FKs)               |
| Action               | `action` (`pgEnum`: CREATE / UPDATE / DELETE)                             |
| Actor                | `changed_by_id` (FK, SET NULL) + `changed_by_name` / `changed_by_email`   |
| Timing               | `change_timestamp` (NOT `created_at`)                                     |
| Snapshots            | `snapshot_before` / `snapshot_after` (`jsonb`, typed `$type<PackingRow>`) |

### Snapshot Strategy

| Operation | Action | `snapshot_before`               | `snapshot_after`         |
| --------- | ------ | ------------------------------- | ------------------------ |
| Create    | CREATE | `null`                          | Full created packing row |
| Update    | UPDATE | Full row before update          | Full updated row         |
| Delete    | DELETE | Full active row before deletion | Full soft-deleted row    |
| Restore   | UPDATE | Full soft-deleted row           | Full restored row        |

### Rules

- ✅ Every packing service/API mutation (create/update/delete/restore) MUST write a history row
- ✅ Restore is an `UPDATE` history action, not a separate enum value
- ✅ Use database transactions for packing mutations + history logging
- ✅ History MUST remain append-only through application code and read-only through the admin API — never add application update/delete operations for history rows
- ⚠️ Current database constraints do not enforce immutable history storage; direct SQL and seed imports are outside the application audit guarantee
- ✅ Text snapshots (`changed_by_name`, `changed_by_email`) persist even if user is deleted
- ✅ Denormalized `region_id` / `country_id` / `category_id` keep history filterable even after packing rows are removed

---

## 12. Authentication & Authorization

### Technology

- **better-auth** v1.7.10+ with Drizzle adapter (`provider: "pg"`, `transaction: true`)
- **Neon serverless driver** (`@neondatabase/serverless`) for database connectivity
- **Admin plugin** for role-based access control (with custom `ac` / roles)
- **`@better-auth/i18n`** for internationalized auth errors (built-in locales)
- **Email/password** authentication with required email verification and `disableSignUp: true`
- **Google OAuth** provider configured with `disableSignUp: true`; OAuth cannot implicitly create accounts
- **Admin-only account provisioning** through `/admin/users`; no public sign-up page exists
- **nextCookies** plugin for Next.js cookie handling

### Email & Verification Lifecycle

- `requireEmailVerification: true` — unverified users cannot sign in
- `sendOnSignUp: true` remains configured for better-auth's sign-up branch, although public sign-up is disabled; admin creation explicitly requests a verification email
- `autoSignInAfterVerification: true` — users are signed in after verifying
- `sendVerificationEmail` / `sendResetPassword` render bilingual react-email templates and await `EmailService` delivery; delivery errors are caught, logged, and swallowed (see Section 20)

### Session

- Session `cookieCache` enabled with `maxAge: 60` (seconds)
- Admin-created users receive their verification email via a server-side call to `/api/auth/send-verification-email` with the `NEXT_LOCALE` cookie

### Auth Helpers

| Helper              | Location                       | Purpose                                                             |
| ------------------- | ------------------------------ | ------------------------------------------------------------------- |
| `auth`              | `/src/lib/auth/auth.ts`        | better-auth server instance                                         |
| `authClient`        | `/src/lib/auth/auth-client.ts` | Client-side auth methods                                            |
| `checkApiAuth`      | `/src/lib/auth-helpers.ts`     | Validate session in API                                             |
| `checkApiAdmin`     | `/src/lib/auth-helpers.ts`     | Validate admin role in API                                          |
| `getApiAuthSession` | `/src/lib/auth-helpers.ts`     | Raw session lookup in API                                           |
| `ApiAuthSession`    | `/src/lib/auth-helpers.ts`     | Session type; `role` normalized to `"admin" \| "user"` (never null) |

### Session in RSC

```typescript
import { auth } from "@/lib/auth/auth";
const session = await auth.api.getSession({ headers });
```

### Session in Client

```typescript
import { useSession } from "@/lib/auth/auth-client";
const { data: session } = useSession();
```

### Rules

- ❌ Never trust client-side role checks
- ❌ Never expose sensitive auth data to client
- ✅ Every protected API route MUST call `checkApiAuth` or `checkApiAdmin`
- ✅ Every protected page MUST check session in RSC
- ✅ Auth error messages are internationalized via `@better-auth/i18n`
- ✅ Removed users MUST be frozen against every administrative mutation, including role changes, with a localized `USER_ACCOUNT_REMOVED` error
- ⚠️ **Current gap:** the `hooks.before` guard covers `/admin/ban-user`, `/admin/unban-user`, and `/admin/update-user`, but the role-change path uses `auth.api.setRole` and is not covered. Closing this gap is required; the missing guard is not an accepted exception (see Section 14)

---

## 13. Role System Rules

### Roles

| Role    | Description                                                    |
| ------- | -------------------------------------------------------------- |
| `user`  | Can view public content, edit own profile                      |
| `admin` | Full access to all management features (no hard user deletion) |

### Access Control Setup

```typescript
// /src/lib/auth/permissions.ts
import { createAccessControl } from "better-auth/plugins/access";
import {
  defaultStatements,
  userAc,
  adminAc,
} from "better-auth/plugins/admin/access";

const statement = {
  country: ["create", "update", "delete"],
  region: ["create", "update", "delete"],
  category: ["create", "update", "delete", "reorder"],
  packing_way: ["create", "update", "delete"],
  packing_history: ["view"],
} as const;

export const ac = createAccessControl({ ...defaultStatements, ...statement });

export const user = ac.newRole(userAc.statements);

// Admin deliberately LOSES the `user.delete` statement — removal is ban-based
export const admin = ac.newRole({
  ...adminAc.statements,
  user: adminAc.statements.user.filter((permission) => permission !== "delete"),
  ...statement,
});
```

### RBAC Permission Matrix

| Resource        | Action                            | User | Admin |
| --------------- | --------------------------------- | :--: | :---: |
| Home page       | view                              |  ✅  |  ✅   |
| Countries list  | view                              |  ✅  |  ✅   |
| Regions list    | view                              |  ✅  |  ✅   |
| Packing ways    | view                              |  ✅  |  ✅   |
| PDF export      | download                          |  ✅  |  ✅   |
| Profile         | edit own (name/image)             |  ✅  |  ✅   |
| Country         | create/update/delete              |  ❌  |  ✅   |
| Region          | create/update/delete              |  ❌  |  ✅   |
| Category        | create/update/reorder             |  ❌  |  ✅   |
| Packing way     | create/update/delete              |  ❌  |  ✅   |
| Packing history | view                              |  ❌  |  ✅   |
| Users           | create / role / ban / soft-remove |  ❌  |  ✅   |
| Users           | hard delete                       |  ❌  |  ❌   |

### Rules

- ❌ No additional roles beyond `user` and `admin`
- ❌ No permission checks outside the permissions system
- ✅ Admin routes protected at layout level (`AdminGuard`) AND API level (`checkApiAdmin`)
- ✅ The admin role MUST NOT include `user.delete` — user removal is always ban-based (Section 14)

---

## 14. User Management & Ban Convention

Account administration is performed exclusively through **better-auth's admin server API** (`auth.api.*`) from `user.service.ts` — never through direct account-table mutations. Read-only user joins for actor/display data in content and history services are permitted; they must not become an alternate account-administration path.

### Operations

| Operation      | better-auth call                              | Notes                                      |
| -------------- | --------------------------------------------- | ------------------------------------------ |
| List users     | `auth.api.listUsers`                          | Paginated, email search (`contains`)       |
| Get user       | `auth.api.getUser`                            |                                            |
| Create user    | `auth.api.createUser` + verification email    | Admin-created users get verification email |
| Change role    | `auth.api.setRole`                            | `user` ⇄ `admin`                           |
| Ban            | `auth.api.banUser`                            | Optional reason + `banExpiresIn` (seconds) |
| Unban          | `auth.api.unbanUser`                          |                                            |
| Soft remove    | `auth.api.banUser` with `USER_REMOVED_MARKER` | Marker reason: `"USER_REMOVED_BY_ADMIN"`   |
| Update profile | `auth.api.updateUser` (name, image)           | Used by `/api/profile`                     |

### Ban Expiry Options

`EXPIRY_BAN_OPTIONS` (in `/src/constants/index.ts`):

| Option      | Seconds     |
| ----------- | ----------- |
| `permanent` | `undefined` |
| `1d`        | `86_400`    |
| `7d`        | `604_800`   |
| `30d`       | `2_592_000` |

- Expired bans are treated as active users via `isBanExpired()` (in `/src/lib/utils.ts`)

### Frozen Accounts (Removed Users)

- Removed users are banned with `banReason = USER_REMOVED_MARKER`
- A `hooks.before` middleware in `auth.ts` guards `/admin/ban-user`, `/admin/unban-user`, `/admin/update-user`
- Requests to those three guarded paths throw `APIError("FORBIDDEN", { code: "USER_ACCOUNT_REMOVED" })` for a removed account
- The error message is localized **manually** (en/ar map in `auth.ts`) because hook errors bypass the i18n plugin's `after` hook
- **Known gap:** `PUT /api/admin/users/[id]` calls `auth.api.setRole`, which is not one of the guarded paths. Role changes for removed accounts MUST be blocked before this requirement is considered satisfied

### Rules

- ❌ Never hard-delete users (admin role lacks `user.delete`)
- ❌ Never unban, edit, ban, or change the role of a removed (`USER_REMOVED_MARKER`) account
- ❌ Never mutate the `user` table directly for account administration — always use `auth.api.*`
- ✅ Read-only joins to `user` for packing/history actor names and emails are allowed when they expose only necessary display fields
- ✅ Removed users keep their audit history (packing `created_by_id` FKs use `ON DELETE SET NULL`)
- ✅ Ban dialogs use `EXPIRY_BAN_OPTIONS`; expired bans render as active via `isBanExpired`

---

## 15. API Design Standards

### REST Principles

| Method | Purpose         | Notes                                     |
| ------ | --------------- | ----------------------------------------- |
| GET    | Fetch data      | Public routes don't require auth          |
| POST   | Create / action | Requires `checkApiAuth` / `checkApiAdmin` |
| PUT    | Update          | Requires `checkApiAdmin` for admin routes |
| DELETE | Remove / unban  | Soft delete, requires admin               |

### Route Structure (verified against codebase)

```
# Public
/api/home                                   # GET  (stats + featured countries)
/api/countries                              # GET  (paginated; ?q=&page=)
/api/countries/[countrySlug]                # GET  (country with its regions)
/api/countries/[countrySlug]/[regionSlug]   # GET  (region packing data)
/api/regions                                # GET  (paginated; ?q=&page=)

# Authenticated
/api/profile                                # PUT only (own profile partial update via multipart FormData; profile reads use the RSC session)
/api/auth/[...all]                          # better-auth handlers (Arcjet-protected — see Section 28)

# Admin only
/api/admin/dashboard                        # GET   (stats + recent history)
/api/admin/countries                        # GET, POST (POST = multipart FormData with image_file)
/api/admin/countries/[countrySlug]          # PUT, DELETE (soft delete)
/api/admin/countries/deleted                # GET
/api/admin/countries/[countrySlug]/restore  # POST
/api/admin/regions                          # POST  (list reads use public /api/regions)
/api/admin/regions/[id]                     # GET, PUT, DELETE (soft delete)
/api/admin/regions/deleted                  # GET
/api/admin/regions/[id]/restore             # POST
/api/admin/categories                       # GET, POST
/api/admin/categories/[id]                  # PUT  (delete endpoint not yet implemented)
/api/admin/categories/reorder               # PUT  (batch `{ id, sort_order }[]`)
/api/admin/packing-ways                     # GET, POST (multipart FormData with image)
/api/admin/packing-ways/[id]                # GET, PUT, DELETE (soft delete)
/api/admin/packing-ways/form-data           # GET  (countries/regions/categories for forms)
/api/admin/packing-ways/deleted             # GET
/api/admin/packing-ways/[id]/restore        # POST
/api/admin/packing-history                  # GET  (paginated, filterable)
/api/admin/users                            # GET (paginated email search), POST (create user)
/api/admin/users/[id]                       # PUT, DELETE (DELETE = ban-based soft remove)
/api/admin/users/[id]/ban                   # POST (ban), DELETE (unban)
```

### Response Format (MANDATORY for custom application APIs)

```typescript
// Success
{ "success": true, "data": {...} }

// Error
{ "success": false, "error": { "message": "...", "details": {...} } }
```

This envelope applies to custom routes under `/api`, excluding `/api/auth/[...all]`. better-auth owns its response contracts, and Arcjet denials currently return plain text or `{ message }`; these are explicit external/protection-layer exceptions, not patterns to copy into custom resources.

**Known conformance gaps:** several custom routes still construct error responses directly with `NextResponse.json()`, and some success/error status codes are inconsistent. These paths MUST be migrated to the standard helpers rather than treated as alternate contracts.

### Rules

- ❌ No inconsistent response shapes within custom application APIs
- ❌ No unhandled errors — always wrap in try/catch
- ✅ Return custom success/error responses via `apiSuccess()` and `handleApiError()`
- ✅ Use HTTP status codes appropriately (200, 201, 400, 401, 403, 404, 409, 500)
- ❌ No standalone upload endpoint — image uploads are handled inline in resource routes via multipart FormData (Section 19)
- ✅ Restore actions use `POST /restore` (not PUT/PATCH)
- ✅ Do not force better-auth or Arcjet responses into the custom envelope at the cost of breaking their clients

---

## 16. Validation Rules

### Technology

- **Zod v4** for all input validation
- Translator-aware schemas using `_Translator` type from next-intl
- Zod 4 syntax: `z.string({ error })`, `z.email()`, `z.file()`, `flattenError()`

### Base + Composed Schema Pattern

All schemas live in `/src/lib/validations.ts`:

```typescript
import type { _Translator } from "next-intl";

// Base schemas (reusable)
export const nameSchema = (t: _Translator) =>
  z
    .string({ error: t("name_required") })
    .trim()
    .min(3, { error: t("name_too_short") })
    .max(50, { error: t("name_too_long") });

// File validation (multipart image fields)
export const ImageSchema = (t: _Translator) =>
  z
    .file({ error: t("image_required") })
    .min(1, { error: t("image_required") })
    .max(MAX_FILE_SIZE, { error: t("too_large") })
    .mime(ACCEPTED_IMAGE_TYPES, { error: t("wrong_type") });

// Composed schemas (per form / API endpoint)
export const signinSchema = (t: _Translator) => z.object({...});
```

### Multipart (FormData) Validation

API routes validate image fields directly from `formData()`:

```typescript
const formData = await request.formData();
const imageFile = ImageSchema(t).parse(formData.get("image_file"));
```

### Validation Locations

| Layer           | What to Validate                                  |
| --------------- | ------------------------------------------------- |
| API routes      | All request data (params, body, query, FormData)  |
| Form components | User input before submission (react-hook-form)    |
| Services        | Validate business rules (not input — done at API) |

### Rules

- ❌ No unvalidated input reaches services
- ❌ No validation inside pure UI components
- ✅ Validate at API boundary for all external data
- ✅ Use `handleApiError()` to convert Zod errors to API responses
- ✅ File uploads MUST pass `ImageSchema` (5MB max, jpeg/png/webp)
- ✅ Names support Unicode letters including Arabic — the regex uses `\p{L}\p{M}` with the `u` flag

**Known conformance gaps:** Zod coverage is extensive but not universal. Some numeric route IDs, query parameters, and request bodies still rely on coercion or manual parsing instead of a boundary schema. Every such path MUST be brought under Zod validation; current omissions do not weaken the “no unvalidated input” rule.

---

## 17. Data Fetching & State Management

### Two Client Modules

| Module               | Location                 | Used by           | Purpose                                            |
| -------------------- | ------------------------ | ----------------- | -------------------------------------------------- |
| `api` (server reads) | `/src/lib/api.ts`        | RSC pages         | Public cached reads plus uncached home/admin reads |
| `apiClient`          | `/src/lib/api-client.ts` | Client components | Mutations (POST/PUT/DELETE)                        |

### Reads (Server Components)

**Current implementation:** public Country list/detail, Region list, and Region packing reads use `"use cache"`, `cacheLife("weeks")`, and tags. Home uses `cache: "no-store"`. Authenticated/admin reads forward request headers and do not use `"use cache"`.

Example of the cached public-read pattern:

```typescript
// In /src/lib/api.ts
getCountries: async (q?: string, page?: number) => {
  "use cache";
  cacheLife("weeks");
  cacheTag("countries");
  const url = new URL(`${API_BASE_URL}${API_ROUTES.COUNTRIES}`);
  if (q) url.searchParams.set("q", q);
  if (page) url.searchParams.set("page", String(page));
  return fetchHandler<getCountriesResponse>(url.toString(), { timeout: 4000 });
},
```

### Mutations (Client Components)

Use `apiClient` + `useTransition` + `toast()`:

```typescript
import { useTransition } from "react";
import { toast } from "sonner";
import { apiClient } from "@/lib/api-client";

const [isPending, startTransition] = useTransition();

startTransition(async () => {
  const result = await apiClient.countries.deleteCountry(slug);
  if (result.success) {
    toast.success("Deleted successfully");
  } else {
    toast.error(result.error.message || "Failed");
  }
});
```

### fetchHandler Conventions (`/src/lib/fetch-handler.ts`)

| Behavior          | Implementation                                      |
| ----------------- | --------------------------------------------------- |
| Default timeout   | 10 seconds                                          |
| FormData timeout  | 120 seconds (uploads are slow)                      |
| Per-call override | `timeout` option (reads often use `4000`)           |
| Content-Type      | `application/json` set ONLY for non-FormData bodies |
| Timeout result    | `{ success: false, status: 408, error: {} }`        |
| Network failure   | `{ success: false, status: 0, error: {} }`          |

### Caching Strategy

| Cache Duration       | Use Case                                       |
| -------------------- | ---------------------------------------------- |
| `cacheLife("hours")` | Suitable frequently changing public data       |
| `cacheLife("days")`  | Suitable slowly changing public reference data |
| `cacheLife("weeks")` | Current public Country/Region reads            |

`cacheTag()` is called on the read side to associate a cached entry with a tag. It does **not** invalidate anything. Mutation routes MUST call `revalidateTag(tag, { expire: 0 })` for every affected cached read.

**Current implementation:** relevant admin mutation routes call `revalidateTag()`, while home is uncached and admin reads are request-specific. Coverage is incomplete: Country deletion/restoration changes public Region-list and Region-packing results but currently invalidates only `countries` and `country-${slug}`, not `all-regions` or `regions-detail`. Those routes MUST invalidate every affected tag. Country → Region form-state behavior also requires follow-up; do not infer correctness merely from the presence of tags.

### Rules

- ❌ No `useState` as a substitute server-data cache
- ❌ No global state management libraries without an approved architectural change
- ❌ Never cache authenticated/admin responses as shared public data
- ✅ Use `cacheTag()` to label cached reads and `revalidateTag()` on mutations to invalidate affected entries
- ✅ Keep client state local and minimal
- ✅ All mutations use `fetchHandler` (via `api` / `apiClient`) with local `useTransition` for loading
- ✅ Use `toast()` (sonner) for success/error notifications

---

## 18. Error Handling

### Error Response Pattern

All custom application API errors MUST go through `handleApiError(error, t)`. better-auth and Arcjet are explicit exceptions. The helper handles, in order:

1. **Zod validation errors** → 400 with `flattenError()` field details
2. **`ApiError`** → structured error with its own status + details
3. **better-auth `APIError`** (< 500) → passes through status/message; 5xx falls to generic 500 so internal messages never leak
4. **`SyntaxError`** (malformed JSON body) → 400
5. **PostgreSQL error codes** → mapped to appropriate status codes (below)
6. **Everything else** → logged server-side, 500 Internal Server Error

### PostgreSQL Error Code Mapping

| Code  | Meaning                     | HTTP Status                                |
| ----- | --------------------------- | ------------------------------------------ |
| 23505 | unique_violation            | 409                                        |
| 23503 | foreign_key_violation       | 400 (row missing) / 409 (still referenced) |
| 23502 | not_null_violation          | 400                                        |
| 22P02 | invalid_text_representation | 400                                        |

> 23503 is disambiguated via Postgres `detail` text: `"is not present in table"` → the referenced row doesn't exist (400), otherwise the row is still referenced by other records (409).

### Response Helpers (`/src/lib/api-response.ts`)

```typescript
apiSuccess(data, status?)   // ✅ success envelope
apiNotFound(t)              // 404, localized
apiUnauthorized(t)          // 401, localized
handleApiError(error, t?)   // ❌ error envelope (chain above)
```

### ApiError Class

```typescript
// /src/lib/errors.ts
export class ApiError extends Error {
  readonly status: number;
  readonly details?: Record<string, string[]>;
}
```

### Rules

- ❌ No raw errors, stack traces, secrets, tokens, passwords, or full auth response bodies exposed to clients or logs
- ✅ Unexpected server errors MAY be logged with `console.error` after redaction/minimization; prefer structured context over dumping arbitrary objects
- ✅ Known operational failures MAY also be logged server-side without exposing them to users
- ✅ Use `toast()` for user-facing error notifications
- ✅ Auth errors internationalized via the better-auth i18n plugin
- ⚠️ **Current gap:** `/api/auth/[...all]` returns `error.toString()` and `stack` on its 500 path and logs complete failed auth response bodies. These MUST be replaced with redacted logging and a generic localized response

---

## 19. File Upload & Media Convention

### Technology

- **Cloudinary** (server-side SDK) — uploads happen ONLY on the server
- **react-dropzone** — `FileUploader` shared component for drag & drop
- Images delivered via `next-cloudinary` (`CldImage` / `SmartImage`)

### Flow

```
Client (FileUploader) → FormData (image_file) → API route
  → ImageSchema validation → uploadImage()/updateImage() → Cloudinary
  → secure_url stored in DB
```

### Service API (`/src/server/services/upload.service.ts`)

| Function                       | Purpose                                      |
| ------------------------------ | -------------------------------------------- |
| `uploadImage(file, path)`      | Upload to a Cloudinary folder → `secure_url` |
| `updateImage(file, public_id)` | Overwrite existing asset in place            |
| `cloneImageFromUrl(url, path)` | Re-host an external image (e.g., flags)      |
| `deleteImage(public_id)`       | Destroy an asset                             |

### Cloudinary Folders

| Resource       | Folder            |
| -------------- | ----------------- |
| Country flags  | `countries_flags` |
| Packing images | `packing-ways`    |
| User avatars   | `users/{userId}`  |

### Rules

- ❌ NO standalone `/api/upload` endpoint — uploads are inline in resource routes
- ❌ NO client-side (unsigned) Cloudinary uploads — secrets never reach the client
- ✅ Every uploaded file MUST pass `ImageSchema` (max 5MB; jpeg/jpg/png/webp)
- ✅ Profile avatar uses `updateImage` when replacing an existing image, `uploadImage` otherwise
- ✅ `fetchHandler` uses a 120s timeout for FormData bodies

---

## 20. Email Convention

### Technology

- **react-email** for templates (`/src/emails/components`)
- **nodemailer** SMTP transport (`/src/emails/emailService.ts`, Gmail host, port 587)
- Bilingual messages: `/src/emails/messages/EnEmail.json` + `ArEmail.json`

### Templates

| Template             | Exports                                              |
| -------------------- | ---------------------------------------------------- |
| `VerificationEmail`  | Component + `VerificationEmailSubject` (per-locale)  |
| `ResetPasswordEmail` | Component + `ResetPasswordEmailSubject` (per-locale) |

### Usage Pattern

```typescript
// Locale comes from NEXT_LOCALE; Arabic is the default fallback.
const locale = getLocaleFromRequest(request);
try {
  const html = await render(VerificationEmail({ user, url, locale }));
  await EmailService({
    to: user.email,
    subject: VerificationEmailSubject[locale],
    html,
  });
} catch (error) {
  // Log safely; do not expose delivery failure as an auth failure.
  console.error("[auth] Verification email delivery failed");
}
```

### Rules

- ❌ No hardcoded email text or subject lines outside the bilingual email message/template system
- ✅ Delivery is awaited inside the current auth callbacks; do not describe it as fire-and-forget
- ✅ Email delivery errors MUST NOT fail the auth flow — catch, safely log, and swallow them
- ⚠️ **Current gap:** the callbacks await and swallow delivery errors correctly, but `console.error("error", error)` dumps the raw error object. Replace it with redacted/minimized logging such as the example above
- ✅ Subjects exported as per-locale constants from the template file
- ✅ Emails rendered with `render()` from react-email, sent via the `EmailService` default export
- ✅ Locale resolved via `getLocaleFromRequest`, which reads the `NEXT_LOCALE` cookie and falls back to the default Arabic locale when absent/invalid
- ✅ SMTP configuration is required for functioning verification/reset delivery; swallowed errors mean a successful auth response does not prove delivery

---

## 21. Pagination Convention

### Constants (`/src/constants/index.ts`)

| Constant               | Value |
| ---------------------- | ----- |
| `ITEMS_PER_PAGE`       | `8`   |
| `MAX_PAGINATION_LIMIT` | `100` |

### Rules

- ✅ Services clamp `page >= 1` and `limit <= MAX_PAGINATION_LIMIT`
- ✅ Query params: `q` (search) + `page` — built via `URL.searchParams`, never string concat
- ✅ Services return `{ items, totalItems, totalPages }` (or entity-named equivalents)
- ✅ URL state synced via `updateUrlQuery` (`/src/lib/utils.ts`) — no bespoke query builders
- ✅ UI uses the shared `Pagination` component + matching `*Skeleton` components
- ✅ Search inputs debounce via `@tanstack/react-pacer`
- ❌ No offset-less "load everything" endpoints

---

## 22. Internationalization (i18n)

### Technology

- **next-intl** for routing and translations
- Locale in URL: `/en/...` and `/ar/...`
- Locales: `en`, `ar` — **default locale: `ar`** (from `DEFAULT_LANGUAGE` in constants)
- Locale middleware lives in `/src/proxy.ts` (Next.js 16 `proxy.ts` convention); the matcher excludes `api`, `trpc`, `_next`, `_vercel`, and static files

### Bilingual Data Pattern

All user-facing text stored as separate columns:

```typescript
// Schema
name_en: text("name_en").notNull(),
name_ar: text("name_ar").notNull(),

// Component usage
const name = locale === "ar" ? country.name_ar : country.name_en;
```

### i18n Files

| File                                | Content              |
| ----------------------------------- | -------------------- |
| `/src/messages/en.json`             | English translations |
| `/src/messages/ar.json`             | Arabic translations  |
| `/src/emails/messages/EnEmail.json` | English email texts  |
| `/src/emails/messages/ArEmail.json` | Arabic email texts   |

### Server vs Client Translations

```typescript
// Server Component
import { getTranslations } from "next-intl/server";
const t = await getTranslations("Form");

// Client Component
import { useTranslations } from "next-intl";
const t = useTranslations("Form");
```

### Auth Error Translations

better-auth uses the **built-in locales** from `@better-auth/i18n`:

```typescript
// /src/lib/auth/auth.ts
i18n({
  defaultLocale: routing.defaultLocale,
  detection: ["callback", "header"],
  getLocale: (ctx) => getLocaleFromRequest(ctx.request ?? ctx.headers),
  translations: {
    en: locales.en, // built-in better-auth locale packs
    ar: locales.ar,
  },
}),
```

### Rules

- ❌ No hardcoded text in components
- ❌ No inline strings
- ✅ All UI text via `useTranslations()` or `getTranslations()`
- ✅ RTL MUST be fully supported for Arabic
- ✅ Bilingual fields as separate columns (NOT JSON)
- ✅ Hook-thrown auth errors (e.g., frozen accounts) are localized manually in `auth.ts`
- ⚠️ **Current gap:** some UI and PDF metadata strings remain hardcoded/English-only. Complete localization and RTL quality are requirements, not verified certifications

---

## 23. UI & Design System Rules

### Technology

- **Tailwind CSS v4** with `@tailwindcss/postcss`
- **shadcn/ui** components
- **Tailwind CSS variables** for theming

### Design Tokens

```css
/* Generated by shadcn, customized in app CSS */
--background: ... --foreground: ... --primary: ... --secondary: ... --muted: ...
  --accent: ...;
```

### UI Libraries (approved, each has a job)

| Library                                   | Purpose                            |
| ----------------------------------------- | ---------------------------------- |
| `@dnd-kit/core` + `@dnd-kit/sortable`     | Categories drag & drop reorder     |
| `react-dropzone`                          | `FileUploader` drag & drop         |
| `@tanstack/react-pacer`                   | Debounced search inputs            |
| `@react-pdf/renderer`                     | Packing guidelines PDF export      |
| `next-cloudinary`                         | `CldImage` / `SmartImage` delivery |
| `next-themes`                             | Dark mode (`theme-provider`)       |
| `sonner`                                  | Toasts                             |
| `date-fns`                                | Date formatting                    |
| `react-hook-form` + `@hookform/resolvers` | Forms + Zod resolver               |
| `clsx` + `tailwind-merge` + `cva`         | Class name composition             |
| `lucide-react` / `radix-ui`               | Icons / shadcn primitives          |

### Rules

- ❌ No custom UI primitives unless justified and documented
- ❌ No inline styles
- ❌ No new UI libraries without adding them to this table with justification
- ✅ Use shadcn components for all UI elements
- ✅ Use design tokens via Tailwind CSS variables
- ✅ Consistent spacing via Tailwind spacing scale

---

## 24. Accessibility & Responsiveness

- All UI must be keyboard accessible
- All UI must support screen readers (proper ARIA labels)
- All UI must be mobile responsive
- RTL (Arabic) MUST be fully supported
- Use semantic HTML elements

### Rules

- ✅ All interactive elements have focus states
- ✅ Forms have proper labels and error associations
- ✅ Images have alt text
- ✅ Color contrast MUST meet WCAG AA standards

> These are binding acceptance requirements. No comprehensive accessibility/RTL audit was performed for this synchronization, so current compliance is unverified.

---

## 25. Performance Rules

- Use RSC wherever possible to reduce client bundle
- Minimize re-renders with proper component composition
- Optimize images via Cloudinary with responsive sizes
- Use `loading.tsx` and `error.tsx` for loading/error states

### Rules

- ❌ No heavy client bundles (keep most logic server-side)
- ❌ No redundant fetch calls (use proper caching)
- ✅ Use read-side `cacheTag()` plus mutation-side `revalidateTag()` for targeted cache invalidation
- ✅ Use streaming with `loading.tsx` for better UX
- ✅ Use `@tanstack/react-pacer` for search debouncing

---

## 26. Code Quality Standards

- Strict TypeScript (no `any` types)
- ESLint flat config (`eslint.config.mjs`) with Prettier for code formatting
- TypeScript 5.9+, Next.js 16, React 19
- Aim for small, focused files (prefer under 300 lines)
- Functions should do one thing well
- Avoid deep nesting (prefer early returns)
- Prefer readability over clever abstractions

### Rules

- ❌ No `any` types
- ❌ No commented-out code
- ❌ No TODO comments without issue tracking
- ✅ Small, focused functions
- ✅ Clear naming conventions
- ✅ Self-documenting code (good naming over comments)
- ✅ ESLint flat config (`eslint.config.mjs`) for linting
- ✅ Prettier for formatting

### Actual Quality Commands

- Lint: `npm run lint`
- Apply safe ESLint fixes: `npm run lint:fix`
- Typecheck: `npx tsc --noEmit` (there is no `npm run typecheck` script)
- Production build: `npm run build`
- Format specific files: `npx prettier --write <files>`; verify with `npx prettier --check <files>`

Tests are future infrastructure (Section 31). Do not invent `test`, `typecheck`, or formatting package scripts. A documentation-only change does not establish that production build, runtime integrations, or accessibility checks pass.

---

## 27. Security Rules

- ❌ Never expose secrets to client (use env vars server-side only)
- ❌ Never trust user input (validate everything)
- ❌ Never skip validation at API boundary
- ❌ Never hard-delete users (ban-based removal only — Section 14)
- ✅ Sanitize all inputs
- ✅ Validate permissions on server for every protected action
- ✅ Protect all admin operations at both layout (`AdminGuard`) and API (`checkApiAdmin`) level
- ✅ Arcjet's sign-up-specific branch validates emails (disposable/no-MX denied) and applies restrictive throttling; this branch does not apply to other auth endpoints (Section 28)
- ✅ Removed accounts MUST be frozen against every admin mutation, including role changes; the current `setRole` coverage gap MUST be fixed (Section 14)

---

## 28. Rate Limiting & Bot Protection — Arcjet

### Technology

- **`@arcjet/next`** + **`@arcjet/ip`** (IP extraction)
- Applied ONLY to `/api/auth/[...all]` **POST** (GET passes straight through)

### Rules Configuration

| Scope                | Rules                                                                                                                                           |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Baseline (all POST)  | `shield({ mode: "LIVE" })`                                                                                                                      |
| Sign-up (with email) | `protectSignup` — email deny: `DISPOSABLE`, `INVALID`, `NO_MX_RECORDS`; bots detected; restrictive sliding window: **10 requests / 10 minutes** |
| Other auth endpoints | `detectBot` + sliding window: **60 requests / 1 minute**                                                                                        |

### Identity

```typescript
// characteristics: ["userIdOrIp"]
const userIdOrIp = (session?.user.id ?? findIp(request)) || "127.0.0.1";
```

### Responses (localized via `auth.arcjet` message namespace)

| Cause               | Status | Message key       |
| ------------------- | ------ | ----------------- |
| Rate limit          | 429    | `rateLimit`       |
| Invalid email       | 400    | `emailInvalid`    |
| Disposable email    | 400    | `emailDisposable` |
| No MX records       | 400    | `emailNoMx`       |
| Other email issues  | 400    | `emailGeneric`    |
| Shield / bot denial | 403    | `accessDenied`    |

Arcjet responses intentionally follow their own plain-text/`{ message }` contracts rather than the custom API envelope. The route's raw 500 error/stack response is a security conformance gap, not an approved exception.

### Rules

- ✅ Clone the request before the Arcjet check — better-auth needs an unconsumed body
- ✅ All Arcjet responses MUST be localized (never raw English strings)
- ✅ Rate-limit settings stay as typed `satisfies` constants near the route
- ❌ Do not add public auth endpoints without Arcjet protection
- ✅ Identity falls back: session user id → `findIp(request)` → `"127.0.0.1"`

---

## 29. Logging & Debugging

- Use structured logging in services
- Log meaningful events: authentication, mutations, errors
- Never log sensitive data (passwords, tokens)

### Rules

- ❌ No debug `console.log` or verbose response-body logging in production code
- ✅ Use redacted `console.error` for server-side failures where no structured logger exists
- ✅ Include relevant safe context (route/action, non-secret IDs, timestamp); never dump credentials, tokens, request bodies, or arbitrary error objects without review
- ✅ Email failures are logged and swallowed — never surfaced as auth errors
- ⚠️ Current auth response-body/stack logging violates these rules and is a required security fix

---

## 30. Git & Development Workflow

### Branch Naming

```
feat/feature-name
fix/bug-description
refactor/improvement-name
docs/documentation
```

### Commit Style

```
feat: add packing way creation
fix: resolve auth redirect issue
refactor: improve service layer logic
docs: update API documentation
chore: update dependencies
```

### Rules

- One feature per branch
- One concern per commit
- Descriptive commit messages
- Reference issue numbers when applicable

---

## 31. Testing Expectations (Future Phase)

- Unit tests for service layer functions
- Integration tests for API routes
- Component tests for critical UI elements
- E2E tests for critical user flows

> No test infrastructure exists yet. When added, this section MUST be expanded with framework choices and coverage rules.

---

## 32. Definition of Done (DoD)

A feature is complete ONLY if:

- ✅ Matches architecture rules defined here
- ✅ Fully typed (no `any`)
- ✅ All inputs validated
- ✅ All errors handled
- ✅ Supports i18n (both EN and AR)
- ✅ Responsive UI
- ✅ Accessible (keyboard + screen reader)
- ✅ Passes linting and type checking
- ✅ Builds without errors

---

## 33. Anti-Patterns (Strictly Forbidden)

- ❌ Business logic in components
- ❌ Direct DB access in UI/API routes or outside services without a documented infrastructure exception
- ❌ Hardcoded text in components
- ❌ Unvalidated input
- ❌ Role checks on client only
- ❌ Inconsistent API responses
- ❌ Large monolithic files (>500 lines)
- ❌ Ad hoc/untyped SQL strings or non-parameterized query execution (typed Drizzle `sql<T>` fragments are allowed)
- ❌ Storing bilingual content as JSON columns
- ❌ Missing soft delete filters on active/archive queries
- ❌ Hard-deleting users (removal is ban-based)
- ❌ Client-side Cloudinary uploads (unsigned presets)
- ❌ Direct `user` table account mutations (bypassing `auth.api.*`); read-only actor/display joins remain allowed
- ❌ Hardcoded route URLs (use `ROUTES` / `API_ROUTES` constants)
- ❌ Un-throttled public auth endpoints

---

## 34. Component Organization

### Structure

```
/src/components/
├── ui/                      # shadcn/ui base components (button, card, dialog, table, ...)
│
├── providers/               # App-level context providers
│   ├── AppProviders.tsx     # NextIntlClientProvider + ThemeProvider + TooltipProvider
│   └── theme-provider.tsx
│
├── home/                    # Home page sections
│   ├── HeroSection.tsx
│   ├── StatsBar.tsx
│   ├── HowItWorks.tsx
│   ├── FeaturedCountries.tsx
│   ├── FeaturesShowcase.tsx
│   └── DataUnavailableNotice.tsx
│
├── admin/                   # Admin-specific components
│   ├── AdminGuard.tsx       # Admin route protection
│   ├── AdminQuickActions.tsx
│   ├── AdminStatsCards.tsx
│   ├── AdminShellSkeleton.tsx
│   ├── ActionBadge.tsx      # Shared history/action badge
│   ├── RecentHistoryList.tsx
│   │
│   ├── sidebar/             # Admin sidebar
│   │   ├── AdminSidebar.tsx
│   │   ├── AdminHeader.tsx
│   │   ├── SidebarNavigation.tsx
│   │   ├── SidebarNavigationItem.tsx
│   │   ├── SidebarFooter.tsx
│   │   ├── SidebarBrand.tsx
│   │   ├── config.ts
│   │   └── index.tsx
│   │
│   ├── countries/           # Country management
│   │   ├── AdminCountriesTable.tsx
│   │   ├── CountryRow.tsx
│   │   ├── CountryForm.tsx
│   │   ├── CountryFormCard.tsx
│   │   ├── CountryPreview.tsx
│   │   ├── DeleteCountryButton.tsx
│   │   ├── RestoreCountryButton.tsx
│   │   ├── DeletedCountriesTable.tsx
│   │   └── DeletedCountryRow.tsx
│   │
│   ├── regions/             # Region management
│   │   ├── AdminRegionsTable.tsx
│   │   ├── RegionRow.tsx
│   │   ├── RegionForm.tsx
│   │   ├── DeleteRegionButton.tsx
│   │   ├── RestoreRegionButton.tsx
│   │   ├── DeletedRegionsTable.tsx
│   │   └── DeletedRegionRow.tsx
│   │
│   ├── categories/          # Category management (create/update/drag-reorder)
│   │   ├── CategoriesTable.tsx
│   │   ├── CategoryRow.tsx
│   │   ├── SortableCategoryList.tsx
│   │   ├── CategoriesReorder.tsx
│   │   ├── CategoryFormDialog.tsx
│   │   ├── CategoriesHeader.tsx
│   │   └── CategoriesEmptyState.tsx
│   │
│   ├── packing-ways/        # Packing way management
│   │   ├── AdminPackingWaysTable.tsx
│   │   ├── PackingWayRow.tsx
│   │   ├── PackingWayForm.tsx
│   │   ├── PackingWayFormCard.tsx
│   │   ├── PackingWayLivePreview.tsx
│   │   ├── PackingWaySavedCard.tsx
│   │   ├── PackingWaysFilterBar.tsx
│   │   ├── PackingWaysFilterControls.tsx
│   │   ├── DeletePackingWayButton.tsx
│   │   ├── RestorePackingWayButton.tsx
│   │   ├── DeletedPackingWaysTable.tsx
│   │   └── DeletedPackingWayRow.tsx
│   │
│   ├── history/             # Packing history (audit log) components
│   │   ├── AdminHistoryTable.tsx
│   │   ├── HistoryRow.tsx
│   │   ├── HistoryFilterBar.tsx
│   │   ├── HistoryFilterControls.tsx
│   │   └── HistoryDetailsDialog.tsx
│   │
│   └── users/               # User management
│       ├── AdminUsersTable.tsx
│       ├── UserRow.tsx
│       ├── UserFormCard.tsx
│       ├── BanUserDialog.tsx
│       ├── UnbanUserDialog.tsx
│       ├── RoleChangeDialog.tsx
│       └── RemoveUserDialog.tsx
│
├── auth/                    # Authentication components (no public sign-up form)
│   ├── SignInForm.tsx
│   ├── SocialAuthForm.tsx
│   ├── ForgetPasswordForm.tsx
│   ├── ResetPasswordForm.tsx
│   └── auth-icons.tsx
│
├── layout/                  # Shared layout components
│   ├── header/              # index.tsx + NavigationLink, MobileMenu, LanguageButton, ModeToggle, DropdownMenuAvatar
│   └── footer/              # index.tsx
│
├── profile/                 # Profile page components
│   ├── ProfileSummaryCard.tsx
│   ├── ProfileInformationForm.tsx
│   └── ChangePasswordForm.tsx
│
├── countries/               # Public Country cards, navigation, titles, states
│   ├── CountryCard.tsx
│   ├── CountryNav.tsx
│   ├── CountryHeader.tsx
│   ├── CountryEmpty.tsx
│   ├── CountriesTitle.tsx
│   └── CountriesSkeleton.tsx
│
├── regions/                 # Region display & packing components
│   ├── detail/              # One specific region
│   │   ├── Header.tsx
│   │   ├── Nav.tsx
│   │   ├── Packing.tsx
│   │   ├── GuidelinesEmpty.tsx
│   │   ├── category/        # CategorySection, CategorySectionList, StickyCategoryNav
│   │   └── packing/        # PackingCard, DownloadPDFButton, Lightbox, PackingPDFDocument
│   └── list/                # Card, List, Empty, Title
│
├── shared/                  # Shared utility components
│   ├── Pagination.tsx
│   ├── ErrorState.tsx
│   ├── GlobalSearch.tsx
│   ├── FileUploader.tsx     # react-dropzone based
│   ├── SmartImage.tsx
│   ├── CldImage.tsx
│   ├── Avatar.tsx
│   ├── AttachmentImage.tsx
│   └── Logout.tsx
│
└── skeleton/                # Loading skeleton components
    ├── SearchSkeleton.tsx
    ├── PackingWaysFilterBarSkeleton.tsx
    ├── PackingWayFormSkeleton.tsx
    ├── HistoryTableSkeleton.tsx
    └── HistoryFilterBarSkeleton.tsx
```

### Rules

- Components grouped by domain, not by type
- Shared components go in `shared/`
- shadcn/ui components isolated in `ui/`
- Admin components isolated in `admin/` (one subfolder per resource)
- Admin Country, Region, and Packing Way tables follow the archive pattern: `Admin*Table`, `*Row`, `Delete*Button`, `Restore*Button`, `Deleted*Table`, `Deleted*Row`, form components, and a matching `*Skeleton` where needed
- Category components cover create/edit/reorder only; User components follow the ban-based account lifecycle. Do not generate archive components for resources without an archive contract

---

## 35. Type System

### Type Locations

| Location                       | Content                                                                  |
| ------------------------------ | ------------------------------------------------------------------------ |
| `/src/types/global.d.ts`       | Current ambient API envelopes plus public/admin entity and UI interfaces |
| `/src/types/action.d.ts`       | Current ambient `SignInWithOAuthParams` and `AuthCredentials` interfaces |
| `/src/drizzle/schemas/*.ts`    | Drizzle schema definitions + inferred types                              |
| Drizzle `$inferSelect`         | Row types from DB queries                                                |
| Zod `z.infer<>`                | Typed Zod schema values                                                  |
| `_Translator` from `next-intl` | i18n translator type for validation                                      |

The current type system is concentrated in the two ambient declaration files above. `plan.md` proposes a modular migration but is **not implemented** and must not be used as evidence of the current folder/type structure.

### API Response Types

The wire envelopes are:

```typescript
type SuccessResponse<T = null> = {
  success: true;
  data: T;
  status?: number; // Client/fetch-helper metadata; not serialized by NextResponse.json
};

type ErrorResponse = {
  success: false;
  status: number; // Client/fetch-helper metadata
  error: {
    message?: string;
    details?: Record<string, string[]>;
  };
};

type ActionResponse<T = null> = SuccessResponse<T> | ErrorResponse;
```

`apiSuccess()` and `handleApiError()` wrap the corresponding wire bodies in `NextResponse`. `RouteParams` currently models async `params`/`searchParams`; route-specific handlers may use narrower local types.

**Known conformance gap:** the current ambient `APISuccessResponse` declaration has malformed `Omit` generic syntax, and ambient declarations depend on implicit global `NextResponse`. These declarations MUST be corrected as engineering follow-up; documentation examples must not reproduce them as valid TypeScript.

### Rules

- ✅ All custom API response bodies typed
- ✅ All service function inputs/outputs typed
- ✅ Use Drizzle inferred types for DB rows
- ❌ No `any` types
- ✅ Import referenced types explicitly in modules; fix or deliberately migrate ambient declarations rather than relying on accidental globals

---

## 36. Evolution Rules

- All new features MUST follow this constitution
- Refactoring MUST move code closer to these standards
- Technical debt MUST be reduced continuously
- Constitution MUST be updated when patterns change

---

## 37. Planned Work and Required Follow-ups

The following items are **not implemented** or **not fully conformant**. This list replaces the stale completed-feature inventory; current implemented capabilities are documented in `PRODUCT.md` and the verified route/component sections above.

| Work item                                                        | Classification                | Notes                                                                                                 |
| ---------------------------------------------------------------- | ----------------------------- | ----------------------------------------------------------------------------------------------------- |
| Formal approval lifecycle                                        | Planned product capability    | No draft/review/approval/rejection/publication states exist; saving publishes directly                |
| restcountries.com integration for Add Country                    | Planned                       | `cloneImageFromUrl` already supports re-hosting an external image                                     |
| Category delete/archive/restore                                  | Planned                       | Only create/list/edit/reorder are implemented                                                         |
| Legal pages and real legal-link destinations                     | Planned                       | Footer Privacy/Terms/Compliance links are currently `#` placeholders                                  |
| Fresh-schema baseline and first-admin bootstrap                  | Required setup work           | Committed migrations are upgrades; installation cannot currently create a clean supported environment |
| `.env.example` and safe seed/import path                         | Required setup work           | Seed deletes catalog rows, uses a hard-coded creator ID, and bypasses history                         |
| Auth raw-error/body logging fixes                                | Required security fix         | Remove stack/raw error responses and sensitive/verbose logs                                           |
| Freeze removed-user role changes                                 | Required security fix         | Extend protection to `setRole` path                                                                   |
| Complete API validation/envelope/status consistency              | Required contract fix         | Bring remaining routes under standard schemas/helpers                                                 |
| Cache invalidation and Country → Region form-state fixes         | Required correctness work     | Do not assume tags alone guarantee fresh data or valid form selections                                |
| Accessibility, complete localization, PDF metadata, footer fixes | Required UX/product work      | Current compliance is unverified; legal placeholders and fixed `2026` remain                          |
| Ambient response-type fixes and quality/CI tooling               | Required maintainability work | Tests remain future infrastructure; avoid nonexistent scripts                                         |

---

## 38. Final Law

> If code conflicts with this constitution,
> **the constitution wins — always.**

---

## ✅ Enforcement

This document should be used as:

- Code review checklist
- AI prompt input
- Developer onboarding guide
- Architecture decision reference

---

**End of Constitution**
