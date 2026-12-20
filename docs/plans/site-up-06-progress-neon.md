---
type: plan
title: site-up-06 — Progress marks saved to Neon
description: "Je le sais" marks on verbs, pronouns and words, kept in TanStack Store and localStorage and synced to Neon Postgres per ADR 0004.
tags: [wayfinder, data, ui]
timestamp: 2026-12-20
---

# site-up-06 — Progress marks saved to Neon

**Wayfinder:** `site-up`
**Branch:** `task/site-up-06-progress-neon`
**Status:** done · 2026-12-20

## Criteria

Implement `docs/adrs/0004-progress-saved-in-neon-postgres-under-an-anonymous-learner-id.md`
exactly. Revise 0002's library table if the code differs from it. Never read or edit a
`.env` or `.dev.vars` file. Add `.dev.vars.example` (and `.env.example` if a Node script
reads env) with a placeholder `DATABASE_URL` only.

1. **Schema and migrations, using Drizzle.**
   - Add `drizzle-orm`, `drizzle-kit` and `@neondatabase/serverless` in this change, with
     the lockfile.
   - Put the schema in `src/db/schema.ts`:
     - `learners`: `id` text primary key, `created_at`, `last_seen_at`.
     - `progress`: `learner_id` (references learners, on delete cascade), `kind` (enum
       `verb | pronoun | word`), `item_id` text, `status` text, `updated_at`. The primary
       key is (`learner_id`, `kind`, `item_id`).
   - `drizzle.config.ts` sits at the root, and generated SQL goes in `drizzle/`.
   - Scripts:
     - `pnpm db:generate` runs `drizzle-kit generate`.
     - `pnpm db:migrate` runs a small migrate script, the same as colour-and-beauty's
       `server/api/src/db/migrate.ts`. It prints the target host, never the password,
       and exits 1 with the cause on failure. It reads `DATABASE_URL` from the
       environment.
   - Commit the generated first migration.
2. **Server.**
   - Add TanStack Start server functions (`createServerFn`) in `src/server/progress.ts`:
     - `loadProgress({ learnerId })` returns the marks.
     - `saveMark({ learnerId, kind, itemId, known })` upserts the learner (bumping
       `last_seen_at`), then upserts or deletes the mark.
   - Validate every input: learnerId is 32 lowercase hex, kind is in the enum, itemId is
     1–64 chars of `[a-z0-9-]`.
   - Reach Neon over HTTP (`drizzle-orm/neon-http`).
   - Read `DATABASE_URL` from the Worker environment (`import { env } from
     'cloudflare:workers'`, or whatever this Start and Vite setup supports). When it is
     unset or the call fails, return a typed "offline" result and never throw to the
     page.
3. **Client state.**
   - Add **TanStack Store** (`@tanstack/react-store`) in this change. A single store in
     `src/lib/progress.ts` holds `learnerId | null` and the set of known items.
   - It hydrates from `localStorage` in an effect, so server and client render the same.
   - A toggle applies at once, writes `localStorage`, then calls `saveMark` in the
     background. A failure leaves the local mark and shows nothing alarming.
   - The learner id is created on the first mark with `crypto.getRandomValues` (16 bytes
     as hex).
   - On load with an id, `loadProgress` merges the server marks into the local ones as a
     union.
4. **The mark.**
   - One `KnownToggle` component ("je le sais", `aria-pressed`, at least 40px, `--juste`
     when on), placed on: each verb card header (ticket 04 left a slot), keyed by verb
     id; each pronoun card, keyed by its id; each vocabulary word, keyed by its id.
   - The verb list and theme pages show a count, "7 / 29 je le sais".
5. **Carry link.**
   - Visiting `/?learner=<id>` with a valid id adopts it, saves it, merges marks, and
     strips the param from the URL. Validate it through the root route's
     `validateSearch`.
   - The home page gets a small "Sur un autre appareil" section, shown once an id
     exists. It holds the carry link with a copy button, and one sentence saying that
     anyone with the link can change these marks (the bearer trade-off in ADR 0004).
6. **Works with no database.** With no `DATABASE_URL`, as in local dev and CI, the whole
   site works from `localStorage` and the build passes.
7. **Docs.**
   - Add the db scripts and the `.dev.vars` setup to `docs/workflows/cicd.md` (local
     section) and to the `README.md` command table.
   - Add `src/db`, `src/server` and `drizzle/` to `AGENTS.md` Layout, and remove its
     "no database" wording if any is left.
   - Do not touch `.github/` or `CHANGELOG.md`.
8. **Carried in from wave 2**, because this ticket touches all three pages anyway:
   - Replace `src/components/WordSpeakButton.tsx` and any speak control in the verb
     components with the generic `src/components/SpeakButton.tsx`, and keep one label
     style: `Écouter « … »`.
   - Move the `.speak-button` styles from `src/styles/pronouns.css` into
     `src/styles.css`, so every page shares them.
   - Add the `KnownToggle` styles the same way.
   - Add a `check:words` script for `scripts/check-word-ids.ts` to `package.json`.
   - Run that script from `pnpm check` or as its own step in
     `.github/workflows/checks.yml`.
   - Document `pnpm verbs:print` and `pnpm check:words` in the `README.md` command
     table.
   - List `src/components/`, `src/styles/` and `scripts/` in the `AGENTS.md` Layout
     section.

## Verify

1. Run `pnpm format`, `pnpm check`, `pnpm generate`, `pnpm typecheck`, `pnpm build` and
   `pnpm docs:check`.
2. In a browser with no `DATABASE_URL`:
   - toggle marks on a verb, a pronoun and a word;
   - reload, and check that they persist;
   - check the counts;
   - check that the carry link adopts an id in a second browser profile or a cleared
     storage.
3. Run against a real Neon database. Use a Neon branch made with `neonctl` on a
   throwaway project or branch, and delete it afterwards. Confirm that a mark round-trips
   to Postgres, and say in the PR what was tested.
4. Check at about 390px and at desktop width.
