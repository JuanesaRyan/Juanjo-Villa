# Folder Split Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Repo root becomes `database/`, `backend/`, `frontend/` npm workspaces with no change in site behaviour.

**Architecture:** `git mv` files into the three folders; source-only TS packages consumed by the Next.js app through `transpilePackages`; root `package.json` delegates scripts.

**Tech Stack:** npm workspaces, Next.js 16.4, Sanity 6.27, Node test runner.

**Spec:** `docs/superpowers/specs/2026-12-04-folder-split-design.md`

## Global Constraints

- Package names: `@juanjo/database`, `@juanjo/backend`, `@juanjo/frontend`.
- `.env.local` → `frontend/.env.local`, never tracked. Do not run the seed script.
- Root scripts `dev | build | start | lint` run in `frontend`; `test` runs every workspace's tests.
- Vercel Root Directory becomes `frontend` (owner sets it).

## Review Focus

- `/api/inquiry` still returns 413 / 400 / 422 / `{delivered:false}` exactly as before (backend tests + one curl).
- `/admin` still loads the Studio (curl 200, schema compiled with dictionary-generated fields).
- Sanity content still reaches pages (Sanity CDN images present on `/id`).
- `design.test.ts` path lookups (`src/app/globals.css`, `public/brand`) resolve from `frontend/`.
- Vercel install from a workspace root directory (verified on the branch preview before merge).

---

### Task 1: Move files and wire workspaces

**Files:** `git mv` per spec layout; Create root `package.json`, `database/package.json`, `backend/package.json`, `backend/inquiry-handler.ts`; Modify `frontend/package.json` (was root), `frontend/next.config.ts`, `frontend/tsconfig.json`, `frontend/src/app/api/inquiry/route.ts`, every `@/sanity/*` and `@/lib/inquiry` import, `database/sanity/schemaTypes/translations.ts`, `database/scripts/seed-sanity.ts`, `.gitignore`, README.

**Interfaces — Produces:** `handleInquiry(request: Request): Promise<Response>` in `backend/inquiry-handler.ts`; route `POST` delegates to it. Imports `@juanjo/database/sanity/<file>`, `@juanjo/database/sanity.config`, `@juanjo/backend/inquiry`.

- [ ] Step 1: Branch `refactor/folder-split`; `git mv` files; move `.env.local`.
- [ ] Step 2: Package manifests + `npm install` (one root lockfile). Expected: `node_modules/@juanjo/*` symlinks.
- [ ] Step 3: Rewrite imports; `npx tsc --noEmit -p frontend` → 0 errors; `npm run lint` clean.
- [ ] Step 4: `npm test` → same count as before (24 pass, 0 fail).
- [ ] Step 5: `npm run build` passes; `npm start` → `/id` 200 with `cdn.sanity.io` images, `/admin` 200, `POST /api/inquiry` `{}` → 422.
- [ ] Step 6: Commit `refactor: split repo into database, backend, frontend workspaces`.

### Task 2: Deploy

- [ ] Step 1: Push branch; owner sets Vercel Root Directory = `frontend`.
- [ ] Step 2: Branch preview READY and renders; then owner approves merge → ff-merge main, verify production.
