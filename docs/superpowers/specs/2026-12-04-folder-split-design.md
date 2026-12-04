# Juanjo Villa — split the repo into database / frontend / backend

Date: 2026-12-04 · Base: `main` (live at juanjo-villa.vercel.app)

## Intent

The owner wants the GitHub repo to show three clear parts — `database/`, `frontend/`, `backend/` — by tidying folders only. It stays one website and one Vercel deploy.

## Goals

- Repo root holds three folders, each with its own `package.json`, linked by npm workspaces from a root `package.json`.
- Site, admin (`/admin`), inquiry form, SEO, 3 languages and tests behave exactly as today.
- `npm run dev | build | start | lint | test` still work from the repo root.

## Non-goals

- Separate servers or deploys for backend or database.
- Any change to pages, design, content or Sanity data.

## Anti-goals

- Live site down or showing old/empty content after the switch.
- Secrets (`.env.local`, Sanity token) committed or moved into a tracked place.

## Approaches (owner chose A)

| | Approach | Trade-off |
|---|---|---|
| **A** | Three workspace folders; Next.js app in `frontend/`; Vercel Root Directory → `frontend` | Clear split as asked; owner clicks one Vercel setting |
| B | Website stays at root, add `database/` and `backend/` only | No Vercel change, but no `frontend/` folder |

## Design

```
package.json          workspaces + root scripts (dev/build/start/lint/test → frontend; test → all)
package-lock.json
database/             @juanjo/database — everything Sanity
  sanity/             schemas, structure, generate, slots, env, merge, map (+ cms.test.ts)
  sanity.config.ts  sanity.cli.ts
  scripts/seed-sanity.ts
backend/              @juanjo/backend — inquiry form logic
  inquiry.ts (+ inquiry.test.ts)
  inquiry-handler.ts  handleInquiry(request): Response  (today's route body, NextResponse → Response.json)
frontend/             @juanjo/frontend — the Next.js app
  src/ public/ next.config.ts tsconfig.json eslint.config.mjs vercel.json scripts/grade-photos.py
  src/app/api/inquiry/route.ts → calls handleInquiry
docs/ README.md AGENTS.md BRAND.md assets/   stay at root
```

- Packages ship TypeScript source; `frontend/next.config.ts` lists them in `transpilePackages`. Imports: `@juanjo/database/...`, `@juanjo/backend/...`.
- `database` reads the English dictionary from `frontend` to generate the text fields (resolved through the workspace link).
- `.env.local` moves to `frontend/.env.local` (still git-ignored); seed command becomes `node --env-file=frontend/.env.local database/scripts/seed-sanity.ts`. Do not re-run seed.
- Vercel: owner sets Settings → Build and Deployment → Root Directory = `frontend` (with "include files outside root directory" on). Then the branch preview must build and render before merge. Production keeps serving the current deploy until the merge, so no downtime.

## Left to the builder

Exact `exports` maps, tsconfig/eslint placement, test script globs, README wording.
