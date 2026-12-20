# Changelog

## 2026-12-20

- The site is live at https://apprendre-le-francais.wishing-well.workers.dev.
- Added the pronouns page: nine pronouns, on for nous, tu or vous, and the small words that glue a sentence together, each read aloud in fr-CA.
- Added verb cards to flip through: 29 verbs in five tenses, by button, swipe or keyboard.
- Added vocabulary for a family Christmas, work in software and a trip to small-town Quebec.
- "Je le sais" marks on pronouns, verbs and words save in the browser and sync to Neon Postgres, and a link carries them to another device.
- GitHub Actions checks every pull request, and a push to `main` migrates the database and deploys the Worker.
- Set up the repository: TanStack Start on a Cloudflare Worker, Biome, CI on TanStack Source, and an okq docs bundle.
- Added the design system and two drawn options for the verb card.
- Added the data for 29 verbs and the logic that builds five tenses from it.
