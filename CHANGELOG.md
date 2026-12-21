# Changelog

## 2026-12-21

- Added the adverbs page: 36 adverbs for when, where, how, how much and yes or no, Quebec ones like asteure, tantôt and pantoute included, with where each goes in a sentence.
- On a phone the bottom bar keeps Pronoms, Verbes and Adverbes, and a "Plus" tab opens a sheet listing every section, so the bar has room for more pages.

## 2026-12-20

- Added falloir, avoir besoin de and oser to the helper verb cards, for 32 verbs. Falloir shows only its il row: il faut.
- Added a map under the verb card from each English helper verb to its French. Would, will and used to link to their tense, and should, could and might link to devoir or pouvoir in the conditionnel.
- The site is live at https://apprendre-le-francais.wishing-well.workers.dev.
- Added the pronouns page: nine pronouns, on for nous, tu or vous, and the small words that glue a sentence together, each read aloud in fr-CA.
- Added verb cards to flip through: 29 verbs in five tenses, by button, swipe or keyboard.
- Added vocabulary for a family Christmas, work in software and a trip to small-town Quebec.
- "Je le sais" marks on pronouns, verbs and words save in the browser and sync to Neon Postgres, and a link carries them to another device.
- GitHub Actions checks every pull request, and a push to `main` migrates the database and deploys the Worker once the `CLOUDFLARE_API_TOKEN` repository secret is set. Until then the site stays on its last hand deploy.
- Set up the repository: TanStack Start on a Cloudflare Worker, Biome, CI on TanStack Source, and an okq docs bundle.
- Added the design system and two drawn options for the verb card.
- Added the data for 29 verbs and the logic that builds five tenses from it.
