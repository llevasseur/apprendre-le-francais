---
type: plan
title: site-up-07 — Cloudflare Worker deploy and Neon provisioning
description: Deploy workflow matching colour-and-beauty (migrate then wrangler deploy), the production Neon database, and the first live deploy.
tags: [wayfinder, deploy]
timestamp: 2026-12-20
---

# site-up-07 — Cloudflare Worker deploy and Neon provisioning

**Wayfinder:** `site-up`
**Branch:** `task/site-up-07-deploy`
**Status:** done · 2026-12-20

## Criteria

Implements the deploy half of
`docs/adrs/0005-github-hosts-the-repository-ci-and-deploy-until-tanstack-source-access-arrives.md`.
Never print a connection string or token to the transcript, and never read or edit a
`.env` file. Pipe secret values from command to command instead.

1. **`.github/workflows/deploy.yml`.** Model it on
   `/Users/llevasseur/Documents/ghub/colour-and-beauty/.github/workflows/deploy.yml`, with
   the same pinned action SHAs, `permissions: {}` with `contents: read` on the job, and
   the `production-deploy` concurrency group with `cancel-in-progress: false`. It runs on
   a push to `main` and on `workflow_dispatch`. The steps:
   1. Install with a frozen lockfile.
   2. Run `pnpm generate` and `pnpm build`.
   3. **Check secrets.** Fail with a clear `::error::` naming any of
      `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID` or `DATABASE_URL` that is missing.
   4. **Migrate** with `pnpm db:migrate` and `DATABASE_URL` from secrets.
   5. **Deploy** with `pnpm exec wrangler deploy --message "main at ${SHA::7}"`.
   Comment each step the way the sibling does, in one or two lines.
2. **`wrangler.jsonc`.**
   - Add `"workers_dev": true` and `"observability": { "enabled": true }`.
   - Comment that `DATABASE_URL` is a Worker secret set with `wrangler secret put`.
   - Keep `main` and the compatibility settings working with the TanStack Start build.
3. **Provision.** The owner asked for Neon and a Worker deploy. All of these CLIs are
   logged in on this device.
   1. Create a Neon project named `apprendre-le-francais` with `neonctl` in
      `aws-us-east-2`, the same region as the siblings. If the project already exists,
      reuse it.
   2. Apply the migrations to it.
   3. Store its pooled connection string as the Worker secret `DATABASE_URL` (piped into
      `wrangler secret put`).
   4. Store it as the GitHub repository secret `DATABASE_URL` (piped into
      `gh secret set`).
   5. Set the GitHub secret `CLOUDFLARE_ACCOUNT_ID` from `wrangler whoami`.
   6. Do **not** create a Cloudflare API token. A human creates it, and until then the
      deploy workflow stops at the secrets check (ADR 0005).
4. **First deploy.**
   1. Run `pnpm run deploy` from this ticket's branch. That branch holds the whole
      campaign, because it is cut after tickets 01–06 merged.
   2. Open the `workers.dev` URL at about 390px and at desktop width.
   3. Toggle a mark, then confirm that the row is in Neon by counting rows with
      `neonctl` or `psql`. Do not print the URL.
5. **Docs.**
   - `README.md`: a "Deploy" section in the colour-and-beauty style, covering the live
     URL, how a push to `main` deploys, the three repository secrets, and the API token
     permissions (Workers Scripts: Edit, Account Settings: Read). Say that the token is
     the one manual step left. Also cover the manual `pnpm run deploy`.
   - `docs/workflows/cicd.md`: rewrite the Deploy section to match.
   - `AGENTS.md`: update the Build lines if they changed.
   - `CHANGELOG.md`: one dated entry, 2026-12-20, summarising the campaign as shipped:
     pronouns, verb cards, vocabulary, progress in Neon, GitHub CI, and the deploy.

## Verify

1. Run `pnpm format`, `pnpm check`, `pnpm generate`, `pnpm typecheck`, `pnpm build` and
   `pnpm docs:check`.
2. Validate the YAML.
3. Check that the live URL answers 200 on `/`, `/pronoms`, `/verbes` and
   `/mots/voyage`, and 404 on `/mots/xyz`.
4. Confirm a Neon row round-trip.
5. Report the live URL and the one human step that remains: `CLOUDFLARE_API_TOKEN`.
