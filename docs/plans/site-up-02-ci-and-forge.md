---
type: plan
title: site-up-02 — GitHub Actions checks and forge docs
description: PR checks on GitHub Actions in the colour-and-beauty style, and the docs that say GitHub is the forge until TanStack Source.
tags: [wayfinder, ci]
timestamp: 2026-12-20
---

# site-up-02 — GitHub Actions checks and forge docs

**Wayfinder:** `site-up`
**Branch:** `task/site-up-02-ci-and-forge`
**Status:** done · 2026-12-20

## Criteria

Implements the CI half of `docs/adrs/0005-github-hosts-the-repository-ci-and-deploy-until-tanstack-source-access-arrives.md`.
The deploy workflow is ticket 07, not this one.

1. **`.github/workflows/checks.yml`.** Model it on
   `/Users/llevasseur/Documents/ghub/colour-and-beauty/.github/workflows/checks.yml`: read
   that file and match its shape.
   - It runs on `pull_request` for every base branch, so ticket PRs into
     `wayfinder/site-up` are checked too.
   - Set `permissions: {}` at the top and `contents: read` on the job.
   - Use per-PR concurrency with `cancel-in-progress`.
   - Pin each action to the same full SHA the sibling uses, with the version comment.
     Use `persist-credentials: false`, and `pnpm/action-setup` before `setup-node`
     (node 24).
   - Steps: `pnpm install --frozen-lockfile`, `pnpm check`, `pnpm generate`,
     `pnpm typecheck`, `pnpm build`.
   - Add a `pnpm docs:check` step only if `okq` installs in CI from a pinned, published
     source in one short step. Otherwise leave it out and keep saying in the docs that it
     is a local gate.
2. **`.source/workflows/pr.ts` stays, dormant.** Add a one-line comment at its top: it is
   dormant until TanStack Source access arrives (ADR 0005), and it is a starting point to
   bring up to date at switch-back.
3. **`AGENTS.md`.**
   - Rewrite the forge bullet under Conventions: GitHub hosts the repository and CI until
     TanStack Source access arrives, so use `gh` until then. See ADR 0003 and ADR 0005.
   - Update the `.source/workflows/` line under Layout and add `.github/workflows/`.
   - Change the description at the top, which says "No accounts, no database. Progress
     stays in each learner's browser", so it matches ADR 0004: no accounts, and progress
     saved in the browser and synced to Neon.
4. **`README.md`.**
   - Update "How it is built" for GitHub and GitHub Actions, with Source to come.
   - Update the Status line.
5. **`docs/workflows/cicd.md`.**
   - Rewrite "CI on TanStack Source" as "CI on GitHub Actions", covering what it runs, on
     what, and how to watch it (`gh pr checks <n> --watch`).
   - Keep a short "TanStack Source (dormant)" note pointing at `.source/workflows/pr.ts`.
   - Leave the Deploy section for ticket 07.
6. Do not touch `src/`, `CHANGELOG.md` or `wrangler.jsonc`.

## Verify

Run `pnpm format`, `pnpm check`, `pnpm typecheck`, `pnpm build` and `pnpm docs:check`.
Validate the workflow YAML with `actionlint` if it is installed, otherwise with a YAML
parse. The ticket PR's own `checks` run must go green on GitHub. That run is the proof.
