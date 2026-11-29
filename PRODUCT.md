# Product

<!-- impeccable:product-schema 1 -->

> **Document status:** Synchronized with the current application on November 27, 2026. Implemented behavior, binding requirements, and planned work are identified separately.

## Platform

Web application with localized public pages and an authenticated administration area.

## Users

Three audiences are confirmed:

- **Anonymous visitors** — browse active packing guidelines on the public site, search by country or region, contact the operator through the published email/phone links, and generate region PDFs without an account.
- **Registered `user` accounts** — receive the same public access and can manage their own profile. Accounts are provisioned by an administrator; visitors cannot register themselves.
- **`admin` operators** — manage countries, regions, global categories, packing ways, accounts, and packing history in the `/admin` dashboard.

The viewer's job is to find the right guideline quickly in Arabic or English. The administrator's job is to keep the catalog accurate and account for packing-way changes.

## Product Purpose

Packing Approval is an **admin-managed packing-guideline catalog**. Administrators organize packing instructions by destination and category, publish changes by saving them, and retain an application-level history of packing-way changes.

Despite the product name, there is **no separate approval lifecycle**. Saving a packing way creates or updates publicly visible content immediately; there are no draft, review, approval, rejection, or publication states.

Success means a visitor can find the current guideline for a destination in seconds, and an administrator can answer “who changed what, and when?” for operations performed through the packing services/API.

## Content Model

Content is organized as follows:

- A **Country** contains **Regions**.
- Each **Packing Way** belongs independently to one **Region** and one global **Category**.
- A packing way's Country is derived through its Region; Country is not stored directly on the packing row.
- In the packing-way form, Country → Region is a dependent selection. Category is selected independently and is not a child of Region.
- Only active, non-deleted content is presented as current public guidance.

“Packing way” is valid domain terminology. **Packing Approval** is the product name, not the name of an implemented approval process.

## Implemented Capabilities

### Public experience

- Localized home, country list/detail, region list, and packing-guideline views.
- Arabic (default) and English URLs at `/ar/...` and `/en/...`.
- Country and region browsing, including account/label metadata and category-grouped guidelines.
- Client-side PDF generation per region with `@react-pdf/renderer`; no account is required.
- PDFs include English and Arabic guideline content. Labels such as “Account” and “Labels” are currently English-only.
- A contact page that directs visitors to guidelines, account help, or administrator support and exposes configured `mailto:` and `tel:` links. It does not contain a contact form or store messages.

### Accounts and profiles

- Email/password sign-in with required email verification.
- Password-reset and verification email templates in Arabic and English.
- Google sign-in for eligible pre-provisioned accounts when OAuth credentials are configured.
- Public email/password registration and implicit Google registration are disabled.
- Self-only profile access at `/profile/[id]`, with name/avatar editing and password change.
- Exactly two roles: `user` and `admin`.

### Administration

- Country create, list, edit, soft delete, archive viewing, and restore.
- Region create, list, edit, soft delete, archive viewing, and restore.
- Global category create, list, edit, and drag-and-drop reorder. Category deletion and archive/restore are not implemented.
- Packing-way create, list/filter, edit, live preview, soft delete, archive viewing, and restore.
- Admin-only packing-history filters, pagination, and before/after snapshot details.
- Account creation, role changes, temporary/permanent bans, unban, and ban-based removal. Hard deletion through the admin role is not supported.
- Server-side Cloudinary uploads for country flags, packing-way images, and profile avatars.

## Lifecycle Matrix

| Resource    | Implemented lifecycle                                                       |
| ----------- | --------------------------------------------------------------------------- |
| Country     | Active → soft-deleted → restored                                            |
| Region      | Active → soft-deleted → restored                                            |
| Packing Way | Active → soft-deleted → restored                                            |
| Category    | Create/list/edit/reorder; no delete or archive workflow                     |
| User        | Active, banned, or removed through ban semantics; no `deleted_at` lifecycle |
| Approval    | No separate status or approval lifecycle                                    |

A soft-deleted Country, Region, or Packing Way is hidden from active queries until restored. A removed user remains represented by auth/history records and is marked with the removal ban reason.

## Audit Scope and Guarantees

Packing history records service/API create, update, delete, and restore operations. Each record includes the actor's ID and textual name/email snapshots, denormalized Country/Region/Category context, a timestamp, and row snapshots.

| Operation | History action | `snapshot_before`               | `snapshot_after`      |
| --------- | -------------- | ------------------------------- | --------------------- |
| Create    | `CREATE`       | `null`                          | Full created row      |
| Update    | `UPDATE`       | Full active row before update   | Full updated row      |
| Delete    | `DELETE`       | Full active row before deletion | Full soft-deleted row |
| Restore   | `UPDATE`       | Full soft-deleted row           | Full restored row     |

Packing mutations and their history inserts run in one database transaction. History is **append-only through the application and read-only through the admin API**; the database does not enforce immutable storage. Seed imports and direct database edits bypass this application-level audit guarantee.

History is visible only to administrators at `/admin/history`. Public visitors benefit from the record-keeping behavior but cannot browse it.

## Operating Constraints

The following are binding engineering requirements, detailed in [`CONSTITUTION.md`](./CONSTITUTION.md), rather than claims that every current code path is already conformant:

- Next.js App Router, React Server Components, strict TypeScript, Tailwind CSS, and shadcn/ui.
- UI → API route → service → database separation, with narrowly documented auth/seed infrastructure exceptions.
- Zod validation at external boundaries, server-side authorization, structured custom-API responses, and no raw internal error exposure.
- Server-side-only media credentials and uploads.
- Localized UI content, responsive layouts, keyboard/screen-reader support, and complete RTL behavior.

Selected public Country/Region reads are cached. The home read is currently `no-store`, and authenticated/admin reads are request-specific and generally uncached.

## Current Limitations and Engineering Gaps

These items must not be presented as shipped or verified:

- A fresh database cannot be bootstrapped from the committed migrations alone; they are upgrade migrations for an existing schema. First-admin provisioning also lacks a documented bootstrap flow.
- The legacy/demo seed is destructive, requires a hard-coded creator user ID, and bypasses application history logging.
- Some API boundaries and response paths still need validation, envelope, status-code, and error-redaction fixes.
- Removed-user role changes are not yet covered by the same frozen-account guard as ban/unban/update operations.
- Localization is incomplete: some hardcoded UI/PDF strings remain. Accessibility, full RTL quality, and WCAG AA contrast are requirements, not audited certifications.
- Cache invalidation and Country → Region form-state behavior require follow-up verification/fixes.
- Privacy, Terms, and Compliance pages are not implemented; their footer links currently use `href="#"`.
- The footer copyright year is currently fixed at `2026`, not dynamically calculated.
- Production build, runtime integrations, and end-to-end accessibility have not been verified as part of this documentation review.

## Planned / Not Implemented

- Formal draft/review/approval/rejection/publication workflows, if product requirements later call for them.
- Category deletion and archive/restore.
- Legal pages and real legal-link destinations.
- A complete fresh-install schema baseline, safe first-admin bootstrap, environment template, and non-destructive seed/import path.
- `restcountries.com` assistance for adding countries.
- Automated unit, integration, component, and end-to-end test infrastructure.

## Brand Commitments

- The product name is **Packing Approval** (Arabic: **موافقة التعبئة**).
- “Packing way” is valid domain language for an individual guideline.
- No testimonials, client names, benchmarks, or case studies are supplied; future work must not fabricate them.
- Never display a system-status claim such as “All systems operational”; no status backend supports it.
- Do not describe placeholder legal links or the fixed footer year as complete functionality.

## Evidence on Hand

- [`CONSTITUTION.md`](./CONSTITUTION.md) — binding engineering standards plus current implementation notes.
- [`README.md`](./README.md) — overview, setup constraints, scripts, and architecture summary.
- `public/site-logo.png` — existing site logo asset.
- Current source under `src/` — authoritative implementation evidence for this synchronization.
- No real user research, testimonials, press, or demonstrations are on hand.

## Product Principles

1. **Current content without hidden workflow** — saving an admin change publishes it; do not invent approval states.
2. **Single source of truth** — business logic belongs in services; UI and routes do not query the database directly.
3. **Auditability within a defined boundary** — packing service/API mutations are transactional and append history; do not claim database-enforced immutability or coverage of direct SQL/seed edits.
4. **Bilingual and accessible by requirement** — Arabic/English, RTL, responsive behavior, and accessibility must be tested and improved where implementation falls short.
5. **Safety over convenience** — validate external input, authorize on the server, avoid hard user deletion, and make destructive maintenance operations explicit.
6. **Server-first with measured caching** — prefer RSC and cache only appropriate public data; authenticated data remains request-specific.

## Accessibility & Inclusion Targets

- WCAG AA color contrast, keyboard accessibility, screen-reader support, semantic HTML, and useful alternative text are required targets.
- Responsive, mobile-first layouts are required across public and admin experiences.
- Full Arabic RTL support is a hard requirement, not an enhancement.
- These targets require dedicated verification; this document does not certify current compliance.
