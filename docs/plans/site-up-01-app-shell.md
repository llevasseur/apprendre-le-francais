---
type: plan
title: site-up-01 — App shell and section routes
description: Top bar, responsive section tabs, home page and stub routes every lesson page builds on.
tags: [wayfinder, ui]
timestamp: 2026-12-20
---

# site-up-01 — App shell and section routes

**Wayfinder:** `site-up`
**Branch:** `task/site-up-01-app-shell`
**Status:** done · 2026-12-20

## Criteria

Build the shared shell that tickets 03, 04 and 05 fill in. Follow `AGENTS.md` and
`docs/design/design-system.md`: tokens only, no raw hex in components, named exports,
relative imports with `.ts`/`.tsx`, Big Shoulders for chrome, Gentium Book Plus for French.

1. **Sections and routes.** Five sections, each a TanStack Router file route:
   - `/pronoms`: Pronoms (`src/routes/pronoms.tsx`)
   - `/verbes`: Verbes (`src/routes/verbes.tsx`)
   - `/mots/noel`, `/mots/travail`, `/mots/voyage`: Noël, Moi et le travail, Voyage (one
     dynamic route `src/routes/mots.$theme.tsx` whose loader or `params.parse` rejects any
     other theme with a not-found).
   Each section route is a **stub**: a heading, one sentence, and nothing else. Later
   tickets own those files. Export the list of sections from `src/lib/sections.ts`
   (id, path, French label, English label) so the nav and home page read one source.
2. **Shell in `src/routes/__root.tsx`.** A `--bleu` top bar carrying the wordmark
   "apprendre le français" (lowercase; one fleur-de-lis allowed, in the wordmark only)
   linking home. Section navigation uses TanStack Router `Link` with an active state.
   - Under 600px: the section tabs sit in a fixed bottom bar (`--nuit`), every tab at
     least 40px tall, with `env(safe-area-inset-bottom)` padding, and the page gets
     enough bottom padding that nothing hides behind it.
   - 600px and up: the tabs move into the top bar.
   - Set `<html lang="en">` and mark French text with `lang="fr"`.
   - Add a not-found component and a default error component.
3. **Home page `/`.** Replace the placeholder in `src/routes/index.tsx` with a short
   intro (Quebec French for friends, verbs first) and one link card per section, in a
   single column under 600px and a grid above it. Remove the "placeholder until the verb
   card design is chosen" comment.
4. **CSS convention.** Shell and layout styles go in `src/styles.css`. Establish the rule
   that each later area keeps its own stylesheet at `src/styles/<area>.css`, linked from
   its route's `head().links` with the `?url` import the root already uses, and write
   that rule in a short "Stylesheets" paragraph in `docs/design/design-system.md` under
   Layout. Add any missing layout tokens to `src/styles.css` and the design doc together.
5. **Motion** only answers an action and respects `prefers-reduced-motion`.
6. Do not edit `AGENTS.md`, `README.md`, `CHANGELOG.md` or anything under `.github/` (ticket
   02 and 07 own them).

## Verify

`pnpm format`, `pnpm check`, `pnpm generate`, `pnpm typecheck`, `pnpm build`,
`pnpm docs:check`. Drive the site in a browser at about 390px wide and at desktop width:
the tabs move from bottom to top bar at 600px, every section link works, and an unknown
`/mots/xyz` shows the not-found page.
