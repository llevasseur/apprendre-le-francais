---
type: workflow
title: CI/CD
description: The checks every change passes, how to run them locally, and how CI runs them on TanStack Source.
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

## CI on TanStack Source

`.source/workflows/pr.ts` defines one workflow, `pr`, with one job, `check`. It runs on
every pull request to `main` and every push to `main`.

- `src ci plan` reads the workflows and lists their jobs. Run it after editing one.
- `src ci run pr check` runs the job on your computer.
- `src watch checks <pr-number> --exit-status` waits for a pull request's checks.

The job may reach only the hosts in its `egress` list, today `registry.npmjs.org`.

`pnpm docs:check` is not in CI yet, because the CI image has no `okq`.

## Deploy

`pnpm run deploy` builds and runs `wrangler deploy`. Nothing deploys automatically yet.
