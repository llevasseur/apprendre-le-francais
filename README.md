# Apprendre le français

Quebec French for friends, verbs first. Short lessons on the pronouns, conjugation
tables you can flip through with a map from each English helper verb to its French,
the adverbs that say when, where and how, and the words for a family Christmas, a job in software and a trip to a small Quebec
town.

Live at https://apprendre-le-francais.wishing-well.workers.dev. The repository is on
GitHub, and GitHub Actions checks every pull request. "Je le sais" marks sync to Neon
Postgres.

## Run it

You need Node 24 and pnpm.

```sh
pnpm install
pnpm generate
pnpm dev
```

Then open http://localhost:3200. Without a database the site keeps marks in the
browser. To sync them to Neon locally, copy `.dev.vars.example` to `.dev.vars`, set
`DATABASE_URL`, and run `pnpm db:migrate` with the same URL in your environment or in
`.env` (see `.env.example`).

## Commands

| Command            | Does                                                                         |
| ------------------ | ---------------------------------------------------------------------------- |
| `pnpm dev`         | Dev server on port 3200                                                      |
| `pnpm generate`    | Writes the route tree that typecheck needs                                   |
| `pnpm build`       | Production build                                                             |
| `pnpm typecheck`   | `tsc --noEmit`                                                               |
| `pnpm check`       | Biome lint and format check, then `pnpm check:words`                         |
| `pnpm check:words` | Fails on a repeated word id, adverbs included, or one without its set prefix |
| `pnpm format`      | Fixes what Biome reports                                                     |
| `pnpm docs:check`  | Checks the `docs/` listings, needs [okq](https://github.com/mikevalstar/okq) |
| `pnpm verbs:print` | Prints every generated verb form, to check against conjugation tables        |
| `pnpm db:generate` | Writes a SQL migration into `drizzle/` from `src/db/schema.ts`               |
| `pnpm db:migrate`  | Applies `drizzle/` to `DATABASE_URL`, printing the host but no password      |
| `pnpm run deploy`  | Builds and deploys the Cloudflare Worker                                     |

## How it is built

- [TanStack Start](https://tanstack.com/start) with TanStack Router, on a Cloudflare Worker.
- Progress marks in TanStack Store and `localStorage`, synced through Start server
  functions to [Neon](https://neon.tech) Postgres with Drizzle. No accounts: a random
  learner id, carried to another device by link
  ([ADR 0004](docs/adrs/0004-progress-saved-in-neon-postgres-under-an-anonymous-learner-id.md)).
- GitHub hosts the repository, and GitHub Actions runs the checks in `.github/workflows/` on
  every pull request. [TanStack Source](https://source.tanstack.com) takes over once beta
  access arrives; its CI waits, dormant, in `.source/workflows/`.
- Biome for lint and format.
- Docs in `docs/`, an [okq](https://github.com/mikevalstar/okq) bundle. Start with
  [the index](docs/index.md) and [the design system](docs/design/design-system.md).

## Deploy

One Cloudflare Worker, `apprendre-le-francais`, serves the site at
https://apprendre-le-francais.wishing-well.workers.dev. It reaches Postgres in the Neon
project `apprendre-le-francais` (aws-us-east-2) over HTTP, so it needs no container.

To deploy by hand:

1. Log in to Cloudflare if you have not: `pnpm exec wrangler login`.
2. Apply the migrations to the Neon database:

   ```sh
   DATABASE_URL=<connection string> pnpm db:migrate
   ```

3. Store the pooled connection string as a Worker secret. Without it the site still
   works and keeps marks in the browser only.

   ```sh
   pnpm exec wrangler secret put DATABASE_URL
   ```

4. Build and deploy. Once the repository secrets below are set, a merge to `main`
   does this for you (see [Deploy from GitHub](#deploy-from-github)). Use
   `pnpm run deploy`: a bare `pnpm deploy` is pnpm's own command and does not run this
   script.

   ```sh
   pnpm run deploy
   ```

### Deploy from GitHub

Every push to `main`, merged pull requests included, runs `.github/workflows/deploy.yml`.
It runs `pnpm generate` and `pnpm build`, checks the secrets, applies pending migrations
with `pnpm db:migrate`, then runs `wrangler deploy`. To redeploy without a push, run the
workflow from the Actions tab.

The deploy needs three repository secrets:

```sh
gh secret set CLOUDFLARE_API_TOKEN
gh secret set CLOUDFLARE_ACCOUNT_ID
gh secret set DATABASE_URL
```

`CLOUDFLARE_ACCOUNT_ID` and `DATABASE_URL` are set. `CLOUDFLARE_API_TOKEN` is the one
manual step left: until it exists, every run stops at the secrets check and the live
Worker keeps serving the last deploy. Create it under **My Profile > API Tokens > Create
Custom Token** with these account permissions, scoped to the account that owns the
Worker:

- **Workers Scripts: Edit** deploys the Worker and its assets.
- **Account Settings: Read** lets wrangler read the account.

`DATABASE_URL` is the same connection string as the Worker secret. The workflow uses it
only for the migrate step, and the Worker keeps reading its own secret. Migrations run
before the deploy, so if one fails the old code stays live. The old code also serves
traffic while a migration runs, so keep migrations additive. Add tables and columns in
one pull request, and drop or rename them in a later one once no deployed code reads
them.

Contributors and coding agents should read [AGENTS.md](AGENTS.md) first.
