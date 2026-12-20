# Apprendre le français

Quebec French for friends, verbs first. Short lessons on the pronouns, conjugation
tables you can flip through, and the words for a family Christmas, a job in software
and a trip to a small Quebec town.

Status: the repository is on GitHub, and GitHub Actions checks every pull request. The
lessons are in, and "je le sais" marks sync to Neon Postgres. The deploy is next.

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
| `pnpm check:words` | Fails on a repeated vocabulary id or one without its theme prefix            |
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

Contributors and coding agents should read [AGENTS.md](AGENTS.md) first.
