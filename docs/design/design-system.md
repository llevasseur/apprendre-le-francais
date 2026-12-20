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
for that bar. From 600px the tabs move into the top bar. Hover transitions take
`--motion-quick` (120ms).

### Stylesheets

`src/styles.css` holds the tokens, the base styles and the shell: the top bar, the tabs
and the page. Each later area keeps its own stylesheet at `src/styles/<area>.css`. Its
route imports the file with the `?url` suffix, as `__root.tsx` imports `styles.css`, and
lists it in `head().links`. An area stylesheet uses the tokens and never redefines them. A
new token goes into `src/styles.css` and this document in the same commit.

## The verb card

Open. Two treatments are drawn and the owner has not chosen yet:

- **Sweater band.** A red header with a white-piped blue band carries the verb name. The
  table sits on white below, with a thick blue rule between singular and plural.
  Specimen: `docs/design/specimens/sweater-band.html`.
- **Flag cross.** The card is the flag: four blue quadrants, with the white cross as the
  gap. Singular sits left of the cross and plural right. The verb name shrinks to fit
  its quadrant. Specimen: `docs/design/specimens/flag-cross.html`.

Whichever wins is the one loud element. Everything around it stays quiet.

## Rules

- No Canadiens crest or other team marks. The colours and the stripe are enough.
- One fleur-de-lis at most, in the wordmark.
- Motion only answers an action, and respects `prefers-reduced-motion`.
- Dark mode is not designed yet.
