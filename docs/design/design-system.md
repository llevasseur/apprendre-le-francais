---
type: design
title: Design system
description: Colour, type, spacing and layout rules, drawn from the Quebec flag and the Canadiens sweater.
tags: [design, ui]
timestamp: 2026-12-20
---

# Design system

The look comes from two things: the Fleurdelisé and the Montreal Canadiens sweater.
Both are flat fields of colour, so the interface is flat too.

The tokens live in `src/styles.css`. Change a value here and there in the same commit.

## Colour

| Token         | Hex       | From         | Use                                      |
| ------------- | --------- | ------------ | ---------------------------------------- |
| `--bleu`      | `#003DA5` | Flag field   | Chrome, links, pronouns                  |
| `--rouge`     | `#AF1E2D` | Sweater red  | Primary action, wrong answer, focus ring |
| `--nuit`      | `#192168` | Sweater blue | All body text                            |
| `--glace`     | `#FFFFFF` | The cross    | Cards, stripes                           |
| `--patinoire` | `#EEF2F9` |              | Page background                          |
| `--ligne`     | `#C5D0E6` |              | Rules and borders                        |
| `--encre-2`   | `#4A5385` |              | Secondary text                           |
| `--juste`     | `#1B6B3A` |              | Correct answer only                      |

White text on `--bleu`, `--rouge` and `--nuit` passes WCAG AA, as does `--nuit` on
`--patinoire`.

## Type

| Role                                    | Face                      | Notes                                                                  |
| --------------------------------------- | ------------------------- | ---------------------------------------------------------------------- |
| Headings, verb names, pronouns, buttons | Big Shoulders, 600 to 900 | Condensed signage face with the build of sweater lettering             |
| French words and reading text           | Gentium Book Plus         | Drawn for accented Latin, so é, è, ê, ç and œ stay distinct when small |

The scale runs `--step--1` (0.875rem) to `--step-4`. The two largest steps grow with
the viewport through `clamp()`. Reading text stays under 62 characters a line.

Verb names are lowercase. Do not set labels in capitals.

## Space and shape

- Spacing is on a 4px base: `--space-1` (4px) to `--space-7` (48px).
- Corners are 3px.
- No shadows and no gradients.
- Touch targets are at least 40px tall, primary buttons 48px.

## Layout

| Width        | Layout                                             |
| ------------ | -------------------------------------------------- |
| Under 600px  | One column, section tabs at the bottom             |
| 600 to 960px | Verb list beside the card, tabs in the top bar     |
| Over 960px   | Verb list, card, then all five tenses side by side |

The top bar is `--bleu`, at least `--bar-height` (56px) tall, and carries the wordmark.
Under 600px the section tabs sit in a fixed `--nuit` bar at the bottom, each
`--tab-height` (48px) tall, padded by the safe-area inset. The page leaves room below
for that bar. The bar holds only the sections marked `pinned` in `src/lib/sections.ts`,
then a "Plus" tab. "Plus" opens a sheet that rises from the bottom edge, a `<dialog>` with
a `--rouge` top edge that lists every section, so a new section never crowds the bar.
When the open page has no tab of its own, "Plus" takes its name and the current-tab
style. From 600px every section has a tab in the top bar, and "Plus" is hidden. Hover
transitions take `--motion-quick` (120ms).

### Stylesheets

`src/styles.css` holds the tokens, the base styles and the shell: the top bar, the tabs
and the page. Each later area keeps its own stylesheet at `src/styles/<area>.css`. Its
route imports the file with the `?url` suffix, as `__root.tsx` imports `styles.css`, and
lists it in `head().links`. An area stylesheet uses the tokens and never redefines them. A
new token goes into `src/styles.css` and this document in the same commit.

## The verb card

The owner chose the **sweater band** over the flag cross on 2026-12-20. Specimen:
`docs/design/specimens/sweater-band.html`.

The card on `/verbes` is the one loud element. Everything around it stays quiet.

- **Header.** A `--rouge` field holds a `--bleu` band piped in `--glace` above and below.
  The band carries the lowercase infinitive in Big Shoulders 900 at `--step-4`, the
  position ("3 / 32"), and a slot at its end for a per-verb mark keyed by the verb `id`.
  The English gloss sits under the band in italics, and a verb's usage `note`, if it has
  one, under that.
- **Tense chips.** Five tabs, at least 40px tall, with `aria-selected` on the current
  one. Arrow keys move between them.
- **Table.** One row per pronoun, built from `conjugate()` and `withPronoun()`. Pronoun
  labels are `--bleu` toggle buttons that follow a pronoun from verb to verb. A 5px
  `--bleu` rule splits singular from plural. Each row has a speak button when the
  browser can speak. An impersonal verb such as falloir fills only the il row. Its other
  rows keep their pronoun but show an `--encre-2` dash with no speak button, so the
  table stays the same shape and a followed pronoun still has a row.
- **Foot.** The example sentence, its English, and a speak button.

Under 600px the card stands alone under a previous, picker, next row. From 600px the
verb list sits beside it. Over 960px all five tenses of the current verb follow as
compact tables. Styles live in `src/styles/verbs.css`. `pnpm verbs:print` prints every
generated form for review.

Under the card, a quiet map lists each English helper verb (be, have, do, will, would,
shall, should, can, could, may, might, must, ought to, need, dare, used to). Each one
links to the French card or tense that does its job. A helper that is really a tense,
such as would or used to, links to that tense and keeps the current verb. The items are
`--glace` with a `--bleu` left rule and `--bleu` outlined links at least 40px tall.

The flag-cross specimen, `docs/design/specimens/flag-cross.html`, is kept only as a
record of the treatment that lost. Nothing builds from it.

## Rules

- No Canadiens crest or other team marks. The colours and the stripe are enough.
- One fleur-de-lis at most, in the wordmark.
- Motion only answers an action, and respects `prefers-reduced-motion`.
- Dark mode is not designed yet.
