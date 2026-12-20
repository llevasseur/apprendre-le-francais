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
| `pnpm check`      | Biome lint and format                                                    |
| `pnpm generate`   | Writes `src/routeTree.gen.ts`, which typecheck needs                     |
| `pnpm typecheck`  | `tsc --noEmit`                                                           |
| `pnpm build`      | The production build                                                     |
| `pnpm docs:check` | The `docs/` listings match the files. Run after any change under `docs/` |

`pnpm format` fixes what `pnpm check` reports.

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
