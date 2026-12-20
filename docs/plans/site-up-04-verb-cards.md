---
type: plan
title: site-up-04 — Sweater-band verb cards
description: The /verbes flip-through conjugation cards built as the sweater-band treatment, with typed search params and hotkeys.
tags: [wayfinder, ui, content]
timestamp: 2026-12-20
---

# site-up-04 — Sweater-band verb cards

**Wayfinder:** `site-up`
**Branch:** `task/site-up-04-verb-cards`
**Status:** done · 2026-12-20

## Criteria

Fill the `/verbes` stub route (`src/routes/verbes.tsx`) that ticket 01 created. Follow
`docs/design/design-system.md` and `AGENTS.md`. Use
`docs/design/specimens/sweater-band.html` as the visual reference for the card.

1. **Verb order.** List the 29 verbs in `src/data/verbs.ts` with the action verbs first:
   every `group: 'action'` verb in data order, then `helper`, then `core`. Action verbs
   work in every form, so a learner starts with them. Export the order as one function
   from `src/lib/` (for example `orderedVerbs()`).
2. **The verb card is the sweater band**, built as the specimen draws it:
   - a red (`--rouge`) header with a blue (`--bleu`) band piped in white (`--glace`)
     above and below;
   - the lowercase infinitive in Big Shoulders 900 at `--step-4`;
   - the position "n / 29";
   - the English gloss in italics.
   Below the header come tense chips (`aria-selected`, at least 40px), then the
   conjugation table built from `conjugate()` and `withPronoun()` in
   `src/lib/conjugate.ts`. Pronoun labels are in `--bleu`. A 5px blue rule separates
   singular from plural. The example sentence and its English sit at the foot. The card
   is the one loud element: everything around it stays quiet.
3. **Flip through.**
   - Previous and next buttons, at least 48px.
   - TanStack Router typed search params `verb` (a verb id) and `tense` (a `TenseId`),
     validated with `validateSearch`. Invalid values fall back to the first verb and
     `present`, and a URL can be shared.
   - Add **TanStack Hotkeys** (`@tanstack/react-hotkeys` or the current package name, in
     `package.json` with its lockfile in this change): ←/→ flip verbs, 1–5 pick a tense.
     If that library does not exist or does not fit, use a small `keydown` handler and
     say why in the PR.
   - A horizontal swipe on touch flips verbs. Pointer events only, no library, and
     vertical scroll must still work.
4. **For each pronoun.** An optional `pronoun` search param (index 0–5) highlights that
   row and keeps it highlighted as the learner flips verbs. Render the pronoun row labels
   as toggle buttons, so a learner can follow "je" across every verb.
5. **Speak.** Each row and the example read aloud with `speak()` and `plain()`. Show
   nothing when speech is unsupported, decided in an effect to avoid hydration mismatch.
6. **Layout per the design doc.**
   - Under 600px: the card alone, with a compact verb picker (a `<select>` or a
     disclosure).
   - 600–960px: the verb list beside the card.
   - Over 960px: the verb list, the card, then all five tenses of the current verb side
     by side as compact tables.
7. **Check every form.**
   - Before shipping, compare every generated form, across all 29 verbs and 5 tenses,
     with standard conjugation tables. Pay particular attention to: the passé composé
     agreement marks on être verbs; acheter and payer in the conditionnel; manger in the
     imparfait; `j'` elision before a vowel or `h`.
   - Fix the data in `src/data/verbs.ts`, not the display.
   - Check that the examples are natural Quebec usage, per ADR 0006.
   - Add a small script or test that prints every table, so a reviewer can read the
     forms.
8. **Close the design doc's open verb-card section.** In `docs/design/design-system.md`,
   rewrite "The verb card":
   - The owner chose the **sweater band** over the flag cross on 2026-12-20.
   - Describe the built card briefly.
   - Keep the specimen link.
   - Say the flag-cross specimen stays only as a record. Keep or delete
     `docs/design/specimens/flag-cross.html`, and say which.
9. **Stable ids for ticket 06.** Ticket 06 adds a "je le sais" mark to each card, keyed by
   verb `id`. Leave a clear slot in the card header for it. Do not build the mark.
10. Put styles in `src/styles/verbs.css`. Do not edit `src/styles.css` except to add a
    token, which also goes in the design doc. Do not edit other routes, `AGENTS.md`,
    `README.md` or `CHANGELOG.md`.

## Verify

Run `pnpm format`, `pnpm check`, `pnpm generate`, `pnpm typecheck`, `pnpm build` and
`pnpm docs:check`. In a browser at about 390px wide:
- flip with the buttons;
- switch tenses;
- open a shared `?verb=prendre&tense=passe` URL;
- highlight a pronoun and flip, and check that it stays.

At desktop width, check the three-column layout and the hotkeys. Take a screenshot at
each width.
