---
type: workflow
title: CI/CD
description: The checks every change passes, how GitHub Actions runs them on each pull request, and how a push to main migrates Neon and deploys the Worker.
tags: [ci, process]
timestamp: 2026-12-20
---

# CI/CD

## The gates

Run these before every commit. CI runs the same list.

| Command           | Checks                                                                   |
| ----------------- | ------------------------------------------------------------------------ |
| `pnpm check`      | Biome lint and format, then `pnpm check:words` (vocabulary ids)          |
| `pnpm generate`   | Writes `src/routeTree.gen.ts`, which typecheck needs                     |
| `pnpm typecheck`  | `tsc --noEmit`                                                           |
| `pnpm build`      | The production build                                                     |
| `pnpm docs:check` | The `docs/` listings match the files. Run after any change under `docs/` |

`pnpm format` fixes what Biome reports.

## Local database

None of the gates needs a database. With no `DATABASE_URL` the server functions return
`offline` and the site keeps marks in `localStorage`. CI builds it that way.

To sync marks to Neon while running `pnpm dev`:

1. Copy `.dev.vars.example` to `.dev.vars` and set `DATABASE_URL` to a Neon connection
   string. The Cloudflare Vite plugin passes it to the Worker's `env`. `.dev.vars` is
   gitignored.
2. Run `pnpm db:migrate` with the same URL, exported or in `.env` (see `.env.example`). It
   applies `drizzle/` and prints the target host, never the password. When it fails it
   exits 1 with the cause.

After a change to `src/db/schema.ts`, run `pnpm db:generate` and commit the new SQL in
`drizzle/` with it.

## CI on GitHub Actions

`.github/workflows/checks.yml` runs one job, `checks`, on every pull request, whatever
its base branch. A new push to a pull request cancels that pull request's older run.

The job installs with `pnpm install --frozen-lockfile` on Node 24, then runs
`pnpm check`, `pnpm docs:check`, `pnpm generate`, `pnpm typecheck` and `pnpm build`.
It installs `okq` from its GitHub release, pinned by version and checksum. Bump both
together.

The workflow grants no permissions by default and the job reads only the repository
contents. Every action is pinned to a full commit SHA.

To watch a pull request's checks, run `gh pr checks <number> --watch`.

## TanStack Source (dormant)

`.source/workflows/pr.ts` is the CI for TanStack Source. It does not run until Source
access arrives ([ADR 0005](../adrs/0005-github-hosts-the-repository-ci-and-deploy-until-tanstack-source-access-arrives.md)).
Gates added to `checks.yml` are not copied there, so bring it up to date at
switch-back.

## Deploy

One Cloudflare Worker, `apprendre-le-francais`, serves the site at
https://apprendre-le-francais.wishing-well.workers.dev, with observability on. It reads
`DATABASE_URL` from a Worker secret and reaches the Neon project
`apprendre-le-francais` (aws-us-east-2) over HTTP.

`.github/workflows/deploy.yml` runs on every push to `main` and on `workflow_dispatch`.
It is in the `production-deploy` concurrency group, so one deploy runs at a time and
none is cancelled halfway. The job:

1. Installs with `pnpm install --frozen-lockfile` on Node 24.
2. Runs `pnpm generate` and `pnpm build`.
3. Checks that `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID` and `DATABASE_URL` are
   set, with an `::error::` naming each missing one.
4. Runs `pnpm db:migrate` against `secrets.DATABASE_URL`. The Worker keeps its own copy
   of the secret, and this one is for the migration only.
5. Runs `wrangler deploy --message "main at <sha7>"`.

A failed step stops the job, and the live Worker keeps serving the last deploy. Keep
migrations additive, because the old code serves traffic while a migration runs.

`CLOUDFLARE_API_TOKEN` is not set yet. A human creates it, with Workers Scripts: Edit
and Account Settings: Read, and until then every run stops at the secrets check. See
the README's Deploy section for the steps.

To deploy by hand, run `pnpm run deploy`. It builds and runs `wrangler deploy`. A bare
`pnpm deploy` is pnpm's own command and does not run the script. Set the Worker secret
once with `pnpm exec wrangler secret put DATABASE_URL`.
