---
type: plan
title: site-up-03 — Pronouns page
description: The /pronoms lesson — subject pronouns with stressed forms, notes and spoken examples, plus the pointing, question and glue words.
tags: [wayfinder, ui, content]
timestamp: 2026-12-20
---

# site-up-03 — Pronouns page

**Wayfinder:** `site-up`
**Branch:** `task/site-up-03-pronouns-page`
**Status:** done · 2026-12-20

## Criteria

Fill the `/pronoms` stub route (`src/routes/pronoms.tsx`) that ticket 01 created. Follow
`docs/design/design-system.md` and `AGENTS.md`.

1. **The nine personal pronouns.** Lay out `pronounCards` from `src/data/pronouns.ts` in
   conjugation order. Each card shows:
   - the pronoun, in Big Shoulders and `--bleu`;
   - its English meaning;
   - the stressed form (moi, toi, lui…), labelled;
   - the note, and the example sentence with its English.
   Use one column under 600px and a grid above it. Show the Quebec point that `on`
   replaces `nous` in speech prominently, not as small print. Write a short intro (2–3
   sentences) on tu versus vous, family versus strangers.
2. **Words to point with.** Below the pronouns, add three short sections from the same
   file: `pointingWords`, `questionWords` and `glueWords`. Each word gets its example.
3. **Speak.** Every French word and example gets a button that reads it aloud with
   `speak()` from `src/lib/speak.ts`, labelled for screen readers ("Écouter …"), at least
   40px. Show nothing when `canSpeak` is false.
   - `canSpeak` is false on the server, so avoid a hydration mismatch: decide in an
     effect.
4. **Stable ids for ticket 06.** Ticket 06 adds a "je le sais" mark to each pronoun card,
   so give each card a stable `id` field in `pronounCards` (for example `je`, `tu`, `il`).
   Do not build the mark now.
5. Put styles in `src/styles/pronouns.css`, linked from the route's `head().links`. Do not
   edit `src/styles.css`, other routes, `AGENTS.md`, `README.md` or `CHANGELOG.md`.
6. Before shipping, check every French form and example for correct Quebec usage per
   `docs/adrs/0006-quebec-usage-references-and-the-unverified-vocabulary-notice.md`, and
   fix the data where needed. For example, decide whether "Où est la toilette?" should be
   "Où sont les toilettes?". Usito says la toilette is common in Quebec, so keep it if
   Usito supports it.

## Verify

Run `pnpm format`, `pnpm check`, `pnpm generate`, `pnpm typecheck` and `pnpm build`. In a
browser, at about 390px wide and at desktop width: cards reflow, nothing overflows
horizontally, and the speak buttons work. Take a screenshot at each width.
