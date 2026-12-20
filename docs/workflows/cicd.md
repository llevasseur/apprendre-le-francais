---
type: workflow
title: CI/CD
description: The checks every change passes, how to run them locally, and how GitHub Actions runs them on each pull request.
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

`pnpm run deploy` builds and runs `wrangler deploy`. Nothing deploys automatically yet.
