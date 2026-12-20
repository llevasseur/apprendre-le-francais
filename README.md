# Apprendre le français

Quebec French for friends, verbs first. Short lessons on the pronouns, conjugation
tables you can flip through, and the words for a family Christmas, a job in software
and a trip to a small Quebec town.

Status: the repository, tooling and design system are in place. The lessons are next.

## Run it

You need Node 24 and pnpm.

```sh
pnpm install
pnpm generate
pnpm dev
```

Then open http://localhost:3200.

## Commands

| Command           | Does                                                                         |
| ----------------- | ---------------------------------------------------------------------------- |
| `pnpm dev`        | Dev server on port 3200                                                      |
| `pnpm generate`   | Writes the route tree that typecheck needs                                   |
| `pnpm build`      | Production build                                                             |
| `pnpm typecheck`  | `tsc --noEmit`                                                               |
| `pnpm check`      | Biome lint and format check                                                  |
| `pnpm format`     | Fixes what `pnpm check` reports                                              |
| `pnpm docs:check` | Checks the `docs/` listings, needs [okq](https://github.com/mikevalstar/okq) |
| `pnpm run deploy` | Builds and deploys the Cloudflare Worker                                     |

## How it is built

- [TanStack Start](https://tanstack.com/start) with TanStack Router, on a Cloudflare Worker.
- [TanStack Source](https://source.tanstack.com) will host it, with CI in `.source/workflows/`. The
  repository is local only until beta access arrives.
- Biome for lint and format.
- Docs in `docs/`, an [okq](https://github.com/mikevalstar/okq) bundle. Start with
  [the index](docs/index.md) and [the design system](docs/design/design-system.md).

Contributors and coding agents should read [AGENTS.md](AGENTS.md) first.
