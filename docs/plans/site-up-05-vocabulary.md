---
type: plan
title: site-up-05 — Vocabulary themes
description: Word data and pages for family at Christmas, describing yourself and your work, and travel in a small Quebec town.
tags: [wayfinder, ui, content]
timestamp: 2026-12-20
---

# site-up-05 — Vocabulary themes

**Wayfinder:** `site-up`
**Branch:** `task/site-up-05-vocabulary`
**Status:** done · 2026-12-20

## Criteria

Fill the `/mots/$theme` stub route (`src/routes/mots.$theme.tsx`) that ticket 01 created,
for the themes `noel`, `travail` and `voyage`. Every word follows
`docs/adrs/0006-quebec-usage-references-and-the-unverified-vocabulary-notice.md`.

1. **Data** in `src/data/words/` with one file per theme (`noel.ts`, `travail.ts`,
   `voyage.ts`) and shared types in `src/data/words/types.ts`.
   - Each entry has: a stable `id` that does not depend on `fr` (for example
     `noel-souper`; it never changes once shipped, per ADR 0004), `fr`, `en`, `example`
     (`{ fr, en }`), an optional `note` for register or a Quebec/France contrast, and an
     optional `feminine` for words that change with gender.
   - Group the entries into named groups.
   - Each file opens with a header comment naming its references: Usito for everyday
     words; OQLF GDT and BDL for work terms.
2. **Content**, about 25–40 entries per theme, each with a natural example sentence:
   - **noel, family at Christmas:**
     - greetings and wishes: Joyeux Noël, Bonne année, Bonne et heureuse année;
     - the réveillon, souper, the tourtière, the bûche, cadeaux, bas de Noël, sapin,
       tuque, mitaines;
     - family words: beau-père, belle-mère, beau-frère, belle-sœur, cousin, cousine,
       blonde, chum;
     - table phrases: c'est délicieux, je suis plein / pleine, encore un peu;
     - when tu or vous fits with in-laws.
   - **travail, describing yourself and your work:**
     - je m'appelle, je viens de, j'habite à;
     - ingénieur / ingénieure logiciel, ingénieur / ingénieure en intelligence
       artificielle, développeur / développeuse, l'apprentissage automatique, un modèle,
       le code, une équipe, en télétravail;
     - with a note on the English tech words heard in Montreal offices;
     - a few full self-introduction sentences.
   - **voyage, a small Quebec town:**
     - **à l'hôtel / au gîte:** une chambre, réserver, l'arrivée, le départ, la clé,
       le déjeuner inclus.
     - **au restaurant:** une table pour deux, le menu, l'addition, le pourboire, la
       poutine, le déjeuner, le dîner and le souper as the Quebec meal names, with a note.
     - **magasinage:** magasiner, le dépanneur, l'épicerie, la caisse, payer par carte,
       c'est combien.
     - **en ville:** l'église, le casse-croûte, la station-service, the directions.
3. **Page.**
   - Theme title and a short intro.
   - The groups as sections, each word as a row or card: French in Gentium, English, the
     note in `--encre-2`, a speak button (the same hydration-safe pattern as tickets 03
     and 04), and the example.
   - Feminine forms shown as "ingénieur, ingénieure".
   - One column under 600px.
   - Set the head title per theme.
   - At the foot, the one quiet notice from ADR 0006: "Checked against Usito and the
     OQLF; not yet reviewed by a native speaker. Corrections welcome." The last two words
     link to `https://github.com/llevasseur/apprendre-le-francais/issues`.
4. **Stable ids for ticket 06.** Ticket 06 adds a "je le sais" mark to each word, keyed by
   `id`. Do not build the mark now.
5. Put styles in `src/styles/words.css`. Do not edit `src/styles.css`, other routes,
   `AGENTS.md`, `README.md` or `CHANGELOG.md`.
6. Add a small check that no two ids repeat across the themes, run by `pnpm typecheck` or
   by a script the PR names.

## Verify

Run `pnpm format`, `pnpm check`, `pnpm generate`, `pnpm typecheck` and `pnpm build`. In a
browser at about 390px wide and at desktop width, check each of the three themes: no
horizontal overflow, the notice link works, and speech works. Take a screenshot of each
theme at 390px.
