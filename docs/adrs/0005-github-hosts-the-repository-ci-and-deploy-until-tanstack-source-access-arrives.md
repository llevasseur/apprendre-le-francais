---
type: adr
title: GitHub hosts the repository, CI and deploy until TanStack Source access arrives
description: The public repository lives on GitHub, with GitHub Actions checks on every PR and a migrate-then-deploy Worker workflow on main, until the owner can use TanStack Source.
tags: [process, ci, deploy]
timestamp: 2026-12-20
decided-by: /dev
ratified: false
wayfinder: site-up
grill-round: 2
needs-human: true
---

# GitHub hosts the repository, CI and deploy until TanStack Source access arrives

## Status

Proposed by `/dev` in an unattended run. A human has not ratified it. It supersedes in
part [ADR 0003](0003-tanstack-source-forge.md) until TanStack Source access arrives.

## Context

The owner is on the TanStack Source waitlist, and `src auth login` does not work. The
owner asked for a public repository at `github.com/llevasseur/apprendre-le-francais`.
`/dev` created that repository from the first commit. The owner also asked for Biome
lint and typecheck in CI, and for the Cloudflare Worker deploy their sibling repos use.
The grill asked:

> While Source is unavailable, where do CI and deploy run? Choose one:
>
> - **(a)** Add a `.github/workflows/` CI and a deploy workflow in the colour-and-beauty
>   style, with migrate-before-deploy. This supersedes ADR 0003's "no `.github/`
>   folder" and "use `src`" for now, and it needs a revision of that ADR, `AGENTS.md`
>   and `cicd.md`.
> - **(b)** Keep `.source/workflows/` as the only CI and leave deploy manual, accepting
>   that nothing checks pull requests until beta access arrives.
>
> If (a), say whether `.source/workflows/pr.ts` stays in the tree as dead config or is
> removed, and what decides the switch back.

Only colour-and-beauty deploys a Worker. wishing-well has GitHub Actions CI but no
Worker or wrangler config, so the deploy pattern below comes from colour-and-beauty
alone.

## Decision

Option (a).

- `origin` is GitHub. Use `gh`, not `src`, until Source access arrives.
- `.github/workflows/checks.yml` runs on every pull request. It follows the
  colour-and-beauty shape: pinned action SHAs, `permissions: {}`, and per-PR
  concurrency. It runs `pnpm check`, `pnpm generate`, `pnpm typecheck` and `pnpm build`.
- `.github/workflows/deploy.yml` runs on a push to `main` and on `workflow_dispatch`, in
  a production concurrency group that never cancels a run halfway. It does these steps
  in order:
  1. Install and build.
  2. Check that the secrets are set.
  3. Run `pnpm db:migrate` against `secrets.DATABASE_URL`.
  4. Run `wrangler deploy --message "main at <sha7>"`.
- One Worker serves the TanStack Start app on `workers.dev`, with observability on. No
  container is needed: Postgres is reached over HTTP
  ([ADR 0004](0004-progress-saved-in-neon-postgres-under-an-anonymous-learner-id.md)).
- The Worker reads `DATABASE_URL` from a Worker secret. The workflow's copy is for the
  migration only.
- `.source/workflows/pr.ts` stays in the tree, dormant. It is a starting point to bring
  up to date at switch-back, not a copy of `checks.yml`: gates added to Actions are not
  mirrored there.
- Switch back when `src auth login` works and the repository can be created on Source.
  A new ADR then re-activates ADR 0003 and removes `.github/`.

## Consequences

- Pull requests get checks today, and a merge to `main` deploys.
- Migrations run before the code that needs them. Keep migrations additive, because the
  old code serves traffic while a migration runs.
- The deploy needs three repository secrets: `CLOUDFLARE_API_TOKEN`,
  `CLOUDFLARE_ACCOUNT_ID` and `DATABASE_URL`.
- A human must create the Cloudflare API token. Until that token exists, the deploy
  workflow fails at its secrets check and the owner deploys with `pnpm run deploy`.
- The switch to Source costs a port of every Actions gate added in the meantime.
