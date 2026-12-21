# AGENTS.md

Apprendre le français is a small website that teaches Quebec French to the owner and
their friends: pronouns, verb conjugations to flip through, adverbs, and vocabulary for family
Christmas, work in software, and travel in small-town Quebec. No accounts. Progress saves
in the learner's browser and syncs to Neon Postgres under an anonymous learner id
(ADR 0004).

## Layout

- `src/routes`: TanStack Router file routes. `__root.tsx` is the HTML shell and adopts a
  `?learner=` carry link.
- `src/data`: lesson content as typed data. `verbs.ts` holds each verb's present forms,
  participle and stems, plus an optional `tail` (avoir besoin de) and `impersonal` flag
  (falloir). `english-helpers.ts` maps each English helper verb to its French card or
  tense. `words/` holds the `/mots` themes and `adverbes.ts`, which share the word cards
  and one id space. Write Quebec usage, and check every form before committing it. Never
  rename a shipped verb or word `id`, because progress marks are keyed by it (ADR 0004).
- `src/components`: shared React components. `SpeakButton.tsx` is the only speak control,
  `KnownToggle.tsx` is the "je le sais" mark, and `SectionNav.tsx` is the section tabs
  with the phone's "Plus" sheet. Mark a section `pinned` in `src/lib/sections.ts` to give
  it a tab in the phone's bottom bar.
- `src/lib`: helpers. `conjugate.ts` builds the other tenses from the verb data.
  `speak.ts` reads French aloud with the browser's fr-CA voice. `progress.ts` is the
  TanStack Store of marks, kept in `localStorage` and synced to the server.
- `src/db`: the Drizzle schema (`learners`, `progress`) and the Neon HTTP client.
- `src/server`: TanStack Start server functions. `progress.ts` loads and saves marks, and
  returns `offline` when `DATABASE_URL` is unset or Neon fails.
- `drizzle/`: generated SQL migrations. Change `src/db/schema.ts`, then run
  `pnpm db:generate`. Never edit the SQL by hand.
- `src/styles.css`: design tokens, base styles, and the speak and mark controls every
  page shares. `src/styles/`: one stylesheet per page area.
- `scripts/`: Node scripts. `check-word-ids.ts` runs in `pnpm check`,
  `print-verb-forms.ts` is `pnpm verbs:print`, and `db-migrate.ts` is `pnpm db:migrate`.
- `docs/`: an okq bundle with ADRs, design, features and workflows. Start at
  `docs/index.md`.
- `.github/workflows/`: GitHub Actions. `checks.yml` runs the gates on every pull
  request. `deploy.yml` runs on every push to `main`, merged pull requests included. It
  checks the `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID` and `DATABASE_URL`
  repository secrets, runs `pnpm db:migrate`, then `wrangler deploy`, so keep migrations
  additive.
- `.source/workflows/`: CI for TanStack Source, in TypeScript. Dormant until Source
  access arrives.

## Build

- `pnpm install`, then `pnpm generate` for the route tree. `src/routeTree.gen.ts` is
  gitignored. Never edit or copy it.
- `pnpm dev` serves the app on port 3200. With no `.dev.vars` it runs without a
  database and keeps marks in the browser. To sync to Neon, copy `.dev.vars.example` to
  `.dev.vars` and set `DATABASE_URL`.
- `pnpm db:migrate` applies `drizzle/` to `DATABASE_URL`, from the environment or `.env`
  (see `.env.example`).
- `pnpm run deploy` builds and deploys the Cloudflare Worker to
  https://apprendre-le-francais.wishing-well.workers.dev. A merge to `main` deploys too,
  once the owner sets the `CLOUDFLARE_API_TOKEN` repository secret. Until then the
  deploy workflow stops at its secrets check (README > Deploy from GitHub). The Worker
  reads `DATABASE_URL` from a Worker secret.

## Test

There is no unit test suite yet. Before every commit:

- `pnpm format`, then `pnpm check` (Biome and the word-id check), `pnpm typecheck` and
  `pnpm build` must pass.
- After a change under `docs/`: `pnpm docs:check`. Fix a stale listing with
  `okq --bundle docs index`.
- After a change under `.source/workflows/`: `src ci plan`.
- UI changes: drive the change in a browser at about 390px wide and at desktop width.

## Conventions

- GitHub hosts the repository and CI until TanStack Source access arrives, so use `gh`
  until then. See `docs/adrs/0003-tanstack-source-forge.md` and
  `docs/adrs/0005-github-hosts-the-repository-ci-and-deploy-until-tanstack-source-access-arrives.md`.
- Reach for a TanStack library first, and add it in the change that first uses it. See
  `docs/adrs/0002-tanstack-start-and-ecosystem.md`.
- Follow `docs/design/design-system.md` for colour, type and spacing. Use the tokens,
  never a raw hex value in a component.
- Named exports. Relative imports carry the `.ts` or `.tsx` extension.
- Never commit to `main` directly once the first commit is in. Work on a branch and
  open a pull request.
- Record a significant, hard-to-reverse decision with `okq --bundle docs new adr "<title>"`.

## Keep the docs current

When a change alters install, run, build or test steps, or the layout or conventions,
update `README.md` and the affected line here in the same pull request.
