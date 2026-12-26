![MBBS — Engineered Chaos project 04](docs/portfolio/cover.svg)

# MBBS

**Selected work / 04**

A private, authenticated study workspace for organizing revision notes, search, maps and past-paper references.

[Web application](ayyas-notes/web) · [Database migrations](ayyas-notes/supabase/migrations)

## Problem

A structured workspace makes a large study collection navigable across topics and devices.

## Application

![MBBS sign-in screen](docs/portfolio/application.png)

*Local private-workspace entry screen. Study material requires an authorized account.*

## Key features

- Category browsing, note cards and search
- Interactive concept maps and recall sections
- Authenticated editing for notes, maps and paper references
- Theme toggling and responsive layouts

## Architecture

```mermaid
flowchart LR
  U[Authenticated learner] --> W[Next.js workspace]
  W --> C[Cards and maps]
  W --> Q[Search and browse]
  W --> S[Supabase auth and data]
  S --> P[(PostgreSQL and storage)]
```

## Technical stack

Next.js 15, React 19, TypeScript, Supabase SSR, PostgreSQL, Python and Node import tooling.

## Engineering decisions

Middleware gates private pages. Server and browser Supabase clients divide session-aware queries from interactive UI. Imports and the web application have separate packages.

## Getting started

Node.js 20+ and npm. Use an isolated Supabase project with schema and authorized synthetic content.

```bash
cd ayyas-notes/web
npm ci
npm run dev
```

## Environment configuration

Create web/.env.local with the public project URL and publishable key. Apply the checked-in Supabase migrations in order to a fresh project. Provision an authorized test account in Supabase Auth.

```dotenv
NEXT_PUBLIC_SUPABASE_URL=https://<project>.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<publishable-key>
```

## Testing and verification

Run the checks from the application directory with local development configuration.

```bash
npm run typecheck
npm run build
```

## Status and limitations

Private study content requires authorized sign-in. No public demo is advertised. Import tooling may require server-only service-role credentials; keep them outside the client environment. No medical content or personal records are featured.

---

[Bisanda Jayathilaka](https://github.com/BUNNYBISANDA) · Engineered Chaos
