<div align="center">

<img src="./public/site-logo.png" alt="Packing Approval" height="64" />

# Packing Approval

A bilingual Arabic/English catalog for publishing, browsing, and auditing destination-specific packing guidelines.

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-blue?style=flat-square&logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Neon-336791?style=flat-square&logo=postgresql)](https://neon.tech)

</div>

## Overview

Packing Approval lets administrators maintain packing guidelines for destination Regions and global Categories. Anonymous visitors can browse current, non-deleted content in Arabic or English and generate a bilingual PDF for a Region. Administrators manage the catalog, accounts, and packing history through a guarded dashboard.

**There is no separate approval workflow.** Creating or saving a packing way publishes it directly. The product name is Packing Approval; “packing way” is the domain term for an individual guideline.

The content model is **Country → Region**, with each Packing Way independently assigned to one Region and one global Category. Country is derived through Region; Category is not nested under Region.

## Implemented Features

- **Public catalog** — home, Country list/detail, Region list, category-grouped guideline views, and a guidance/contact page with email and phone links.
- **Anonymous PDF export** — client-generated Region PDFs containing Arabic and English content; some metadata labels are English-only.
- **Admin catalog management** — Countries, Regions, and Packing Ways support create/list/edit, soft delete, archive viewing, and restore. Categories support create/list/edit and drag-and-drop reorder only.
- **Packing history** — admin-only filters and snapshot details for service/API create, update, delete, and restore operations. Restore is recorded as `UPDATE`.
- **Transactional audit writes** — packing mutations and history inserts share a transaction. History is append-only through the application and read-only through the admin API, not database-enforced immutable storage.
- **Admin-provisioned accounts** — public email/password and implicit Google registration are disabled. Email/password sign-in requires verification; optional Google sign-in is limited to eligible pre-provisioned accounts.
- **Self-only profiles** — name/avatar editing and password change.
- **Roles and account administration** — `user` and `admin`, with account creation, role changes, ban/unban, and ban-based removal. Admin hard deletion is not supported.
- **Localized foundation** — Arabic (default, RTL) and English routes and translations. Some hardcoded UI/PDF strings remain, so localization is not yet complete.
- **Security controls** — better-auth server authorization, Arcjet protection for auth POST requests, and extensive Zod validation. Known API validation/error-handling gaps remain documented in the constitution.
- **UI foundation** — Tailwind CSS, shadcn/ui, dark mode, responsive layouts, and Arabic RTL support. WCAG AA and complete accessibility are targets, not certified achievements.

See [`PRODUCT.md`](./PRODUCT.md) for the full product scope, lifecycle matrix, limitations, and roadmap.

## Tech Stack

| Layer     | Technology                                                        |
| --------- | ----------------------------------------------------------------- |
| Framework | Next.js 16 (App Router) + React 19 + TypeScript 5.9               |
| Styling   | Tailwind CSS v4 + shadcn/ui                                       |
| Database  | Neon PostgreSQL via Drizzle ORM                                   |
| Auth      | better-auth (email/password, optional Google, admin plugin, i18n) |
| i18n      | next-intl (Arabic default, English, RTL)                          |
| Images    | Cloudinary (server-side uploads only)                             |
| PDF       | `@react-pdf/renderer` (client-side generation)                    |
| Security  | Arcjet (auth rate limiting, bot detection, sign-up email rules)   |
| Email     | react-email + nodemailer (bilingual templates)                    |

## Getting Started

> **Fresh-install limitation:** the committed SQL files are upgrade migrations for an existing schema, not a complete fresh-database baseline. There is also no supported first-admin bootstrap procedure. The steps below assume an existing compatible database and an already provisioned administrator. Do not treat them as a verified clean installation path.

### Prerequisites

- Node.js **20.9 or newer**
- npm
- An existing compatible Neon PostgreSQL database/schema
- A Cloudinary account
- An Arcjet account/key
- SMTP credentials for verification and password-reset email delivery
- A Google OAuth app (optional, for eligible pre-provisioned accounts)

### Installation

1. Clone the repository and enter the project directory:

   ```bash
   git clone <repo-url>
   cd packing-approval
   ```

2. Install the locked dependencies:

   ```bash
   npm ci
   ```

3. Create a `.env` file manually. There is currently no `.env.example`; use the variable names below with your own values. Never commit real credentials.

   | Variable                            | Requirement    | Purpose                                                                |
   | ----------------------------------- | -------------- | ---------------------------------------------------------------------- |
   | `DATABASE_URL`                      | Required       | Neon/PostgreSQL connection string used by Drizzle                      |
   | `BETTER_AUTH_SECRET`                | Required       | better-auth signing/encryption secret                                  |
   | `BETTER_AUTH_URL`                   | Required       | Canonical better-auth base URL                                         |
   | `NEXT_PUBLIC_SITE_URL`              | Required       | Public site URL used by the auth client and verification-email request |
   | `ARCJET_API_KEY`                    | Required       | Arcjet protection for auth POST requests                               |
   | `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | Required       | Cloudinary cloud name used for delivery and server uploads             |
   | `CLOUDINARY_API_KEY`                | Required       | Server-side Cloudinary API key                                         |
   | `CLOUDINARY_API_SECRET`             | Required       | Server-side Cloudinary API secret                                      |
   | `GMAIL_HOST`                        | Email delivery | SMTP host used by nodemailer                                           |
   | `GMAIL_USER`                        | Email delivery | SMTP username                                                          |
   | `GMAIL_PASS`                        | Email delivery | SMTP password or app password                                          |
   | `GOOGLE_CLIENT_ID`                  | Optional       | Google OAuth client ID for pre-provisioned accounts                    |
   | `GOOGLE_CLIENT_SECRET`              | Optional       | Google OAuth client secret                                             |
   | `NEXT_PUBLIC_API_BASE_URL`          | Optional       | Internal API origin; defaults to `http://localhost:3000`               |

   SMTP settings are required for functioning verification and reset-email flows. Email callbacks await delivery, but catch, log, and suppress delivery errors; a running app therefore does not prove email delivery works.

4. For an **existing compatible schema only**, apply the committed upgrade migrations:

   ```bash
   npm run db:migrate
   ```

   Do not run `db:generate` during ordinary installation; it is a schema-development command. A fresh database first needs the missing baseline/bootstrap work listed under [Known Setup Gaps](#known-setup-gaps).

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000). Sign-in requires an existing, verified account. Because public sign-up is disabled and first-admin bootstrap is unresolved, installation alone does not create an administrator.

### Known Setup Gaps

- No complete baseline migration for a fresh database.
- No documented/supported first-admin provisioning flow.
- No `.env.example` template.
- Destructive legacy seed behavior and a hard-coded creator-user prerequisite.
- Production build, runtime integrations, and fresh onboarding were not verified during the documentation synchronization.

### Destructive Legacy/Demo Seed

`npm run db:seed` is **not an installation step**. It deletes all rows from `packing`, `categories`, `region`, and `country` before importing hard-coded legacy data. It also assigns every imported packing row to the hard-coded creator ID `d73VtutxE1nltVvXNLZcRHFjXg2DQScX`, which must exist in the auth user table or the import will fail.

The seed writes directly through Drizzle, bypasses packing services, and does not create application audit-history rows. Use it only on a disposable demo database after reviewing `src/drizzle/seed.ts`; do not run it against production or valuable data.

## Project Structure

```text
src/
├── app/
│   ├── [locale]/
│   │   ├── (auth)/          # Sign-in, verify-email, forget/reset password
│   │   ├── (root)/          # Home, countries, regions, contact, self-only profile
│   │   └── admin/           # Dashboard, catalog, history, and user management
│   └── api/                 # Public, profile, better-auth, and admin route handlers
├── components/
│   ├── admin/               # Admin resource components
│   ├── auth/                # SignInForm, SocialAuthForm, password forms, icons
│   ├── countries/           # Public Country cards, navigation, and states
│   ├── regions/             # Public Region and packing/PDF components
│   └── ...                  # ui, home, layout, profile, shared, providers, skeletons
├── server/services/         # Business logic and application database access
├── drizzle/                 # DB client, schemas, upgrade migrations, legacy seed
├── lib/                     # Utilities, validation, auth, API/fetch helpers
├── i18n/                    # next-intl routing and locale configuration
├── messages/                # en.json and ar.json translations
├── emails/                  # React Email templates, messages, SMTP service
└── types/                   # Current ambient global.d.ts and action.d.ts types
```

`plan.md` contains a proposed type migration; it is not evidence that a modular type structure has been implemented.

## Architecture and Caching

The intended request flow is:

```text
UI Components → API Routes → Service Layer → Database
```

- Components and API routes must not contain business logic or query the database directly.
- Services own application business logic and database access. better-auth adapter configuration and seed tooling are infrastructure exceptions.
- Account administration uses better-auth's server API rather than direct user-table mutation.
- Selected public Country/Region reads use `"use cache"`, `cacheLife()`, and `cacheTag()`.
- The home read currently uses `cache: "no-store"`.
- Authenticated/admin reads forward request headers and are generally uncached.
- Read-side `cacheTag()` labels entries; mutation routes call `revalidateTag()` to invalidate them. Invalidation coverage still has follow-up work.

See [`CONSTITUTION.md`](./CONSTITUTION.md) for binding standards and known conformance gaps.

## Available Scripts

| Command                 | Description                                                                           |
| ----------------------- | ------------------------------------------------------------------------------------- |
| `npm run dev`           | Start the Next.js development server                                                  |
| `npm run build`         | Create a production build                                                             |
| `npm run start`         | Start the production server after a build                                             |
| `npm run lint`          | Run ESLint                                                                            |
| `npm run lint:fix`      | Run ESLint and apply automatic fixes                                                  |
| `npm run db:generate`   | Generate migrations after intentional schema changes; not an install step             |
| `npm run db:migrate`    | Apply committed migrations to an existing compatible schema                           |
| `npm run db:push`       | Push Drizzle schema changes directly; use only with deliberate database-change review |
| `npm run db:studio`     | Open Drizzle Studio                                                                   |
| `npm run db:seed`       | **Destructively** replace catalog data with legacy/demo data; see warning above       |
| `npm run email:dev`     | Preview email templates on port 4000                                                  |
| `npm run auth:generate` | Generate a better-auth schema into `new-auth-schema.ts` for review                    |

There are no `test`, `typecheck`, or formatting package scripts. Type checking can be invoked directly with `npx tsc --noEmit`, and documentation formatting can be checked with `npx prettier --check <files>`.

## Roles & Permissions

| Capability                                          | Anonymous | `user` | `admin` |
| --------------------------------------------------- | :-------: | :----: | :-----: |
| Browse active public content                        |    Yes    |  Yes   |   Yes   |
| Generate Region PDFs                                |    Yes    |  Yes   |   Yes   |
| Sign in with a provisioned account                  |     —     |  Yes   |   Yes   |
| Edit own profile                                    |     —     |  Yes   |   Yes   |
| Manage Countries, Regions, Categories, Packing Ways |     —     |   —    |   Yes   |
| View packing history                                |     —     |   —    |   Yes   |
| Create users, change roles, ban/unban, remove       |     —     |   —    |   Yes   |
| Hard-delete users through the admin role            |     —     |   —    |    —    |

## Documentation

- [`PRODUCT.md`](./PRODUCT.md) — Product definition, audiences, lifecycle, limitations, and roadmap
- [`CONSTITUTION.md`](./CONSTITUTION.md) — Engineering standards, current contracts, and conformance gaps
- [`DESIGN.md`](./DESIGN.md) — Design system, colors, typography, and component specifications
