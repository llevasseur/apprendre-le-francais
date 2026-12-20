# AGENTS.md

Apprendre le français is a small website that teaches Quebec French to the owner and
their friends: pronouns, verb conjugations to flip through, and vocabulary for family
Christmas, work in software, and travel in small-town Quebec. No accounts. Progress saves
in the learner's browser and syncs to Neon Postgres under an anonymous learner id.

## Layout

- `src/routes`: TanStack Router file routes. `__root.tsx` is the HTML shell.
- `src/data`: lesson content as typed data. `verbs.ts` holds each verb's present forms,
  participle and stems. Write Quebec usage, and check every form before committing it.
- `src/lib`: pure helpers. `conjugate.ts` builds the other tenses from the verb data.
  `speak.ts` reads French aloud with the browser's fr-CA voice.
- `src/styles.css`: design tokens and base styles.
- `docs/`: an okq bundle with ADRs, design, features and workflows. Start at
  `docs/index.md`.
- `.github/workflows/`: GitHub Actions. `checks.yml` runs the gates on every pull
  request.
- `.source/workflows/`: CI for TanStack Source, in TypeScript. Dormant until Source
  access arrives.

## Build

- `pnpm install`, then `pnpm generate` for the route tree. `src/routeTree.gen.ts` is
  gitignored. Never edit or copy it.
- `pnpm dev` serves the app on port 3200.
- `pnpm run deploy` builds and deploys the Cloudflare Worker.

## Test

There is no unit test suite yet. Before every commit:

- `pnpm format`, then `pnpm check`, `pnpm typecheck` and `pnpm build` must pass.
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
