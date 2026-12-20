---
type: plan
title: Wayfinder — site up
description: Campaign map for getting the Apprendre le français site built, saved to Neon and deployed.
tags: [wayfinder]
timestamp: 2026-12-20
---

# Wayfinder — Site up

**Slug:** `site-up`
**Integration branch:** `main` (this campaign is cut from it and merges back into it; the planning and campaign PRs target it)
**Base branch:** `wayfinder/site-up` (cut from the integration branch above; every ticket PR targets it)
**Unattended:** `yes` (fixed at start by whether `--unattended` was typed there; `yes` means the kickoff prompt below resumes this campaign unattended)
**Plans directory:** `docs/plans`
**Started:** 2026-12-20
**Goal:** Ship the mobile-first Quebec French site (pronouns, sweater-band verb cards, three vocabulary themes, progress saved to Neon) with GitHub Actions CI and a Cloudflare Worker deploy.

> Ephemeral scaffolding, on a schedule. Every `site-up-*.md` plan beside this file stays here for the
> campaign's life — marked done once its task lands — so any task can be restarted from what was
> asked. The final ticket `site-up-zz` deletes them all; this map goes when the wayfinder closes. The
> durable output is the merged code and the repo's ADRs, design and workflow docs.

Decisions this campaign rests on, made by `/dev` and not yet ratified:
[ADR 0004](../adrs/0004-progress-saved-in-neon-postgres-under-an-anonymous-learner-id.md),
[ADR 0005](../adrs/0005-github-hosts-the-repository-ci-and-deploy-until-tanstack-source-access-arrives.md),
[ADR 0006](../adrs/0006-quebec-usage-references-and-the-unverified-vocabulary-notice.md).

Waves (file-scope lanes): 01 and 02 together; then 03, 04 and 05 together; then 06; then 07; then zz.

## Agent kickoff prompt

Paste this into an agent CLI from the repository root to begin or resume execution:

```text
Continue the `site-up` wayfinder in this repository.

Read the repository instructions, the wayfinder workflow at ~/.claude/commands/wayfinder.md, and the
campaign map at docs/plans/wayfinder-site-up.md. Inspect the live Git and worktree state before
making changes.

Execute the next unblocked active task from the map. A task is eligible when its status is one of:
never started, deliberately paused, stopped because a usage window ran out (and that window has
since reset), or marked for redoing differently. Never re-execute a task a human rejected — that
one needs a new human decision or a rewritten plan, so report it and pick another.

The campaign's final task — the one numbered `zz`, which deletes the campaign's plan files — is
executed only once it is the last active task left. Skip it while any other task is still active,
and never treat it as done work or drop it from the map: it is the only thing that removes the
plan files, so a campaign that skips it leaves its scaffolding in the repository permanently.

Before choosing a task, repair any task marked in progress that no run is actually behind — check
for a live worktree, a recently pushed branch, or an open pull request. A run stopped by a usage
window usually never gets the turn in which it would have recorded that, so a task can sit marked
in progress with nothing running it, and skipping it every time is how a campaign stalls with every
row marked in progress and nothing executing. Where a run is behind it, leave it. Where none is,
read the branch and rewrite the status: stopped with work in hand becomes stopped-by-usage-window
with a note saying no status was recorded, and stopped with nothing worth resuming becomes never
started. Repair every such row first, then pick a task from the repaired map.

Read its linked plan completely, mark it in progress, then run the task workflow against the plan's
criteria with the campaign base branch as its base, so the work happens in an isolated worktree and
is carried through cleanup and a pull request. Retarget that pull request to the campaign base
branch if the task workflow opened it against the default branch. Follow every repository
verification, documentation, and visual-proof requirement.

If you stop before the pull request is open, set the task's status to say why — deliberately paused,
or stopped because the usage window ran out — with a short note, rather than leaving it marked in
progress.

When reporting back, include the task completed, verification results, the pull-request link, and
any remaining risks or decisions.

This campaign is recorded as unattended in the map header above, so resume it that way: type this
workflow's `--unattended` flag on the invocation you run. That routes the ticket through the
merge-through runner, which resolves conflicts, waits for checks, retargets the pull request onto
the campaign base branch, and merges it there. Do not stop at the open pull request — carry the
ticket through to merged, and never leave it targeting the default branch. Include the merge in
what you report back.
```

## Active tasks

| # | Task | Plan | Branch | Status | Note |
|---|------|------|--------|--------|------|

<!--
Status is exactly one of these six:
  todo          — never started; nothing to resume. Pick it up.
  in-progress   — a ticket run is executing it now. Leave it alone.
  paused        — deliberately stopped, resumable as-is. Pick it back up.
  blocked-limit — the usage window ran out mid-run; nothing is wrong with the
                  work. Resume it once the window resets.
  rejected      — a human reviewed it and turned it down. Do NOT retry it; it
                  needs a new human decision or a rewritten plan.
  redo          — the work landed but must be done again differently. Restart
                  it from the plan.
Note is required for blocked-limit, rejected, and redo; empty for the rest.

The `zz` row is this campaign's final ticket. It always sorts last, it is executed
after every other task, and it deletes every plan in this directory. Do not drop it:
nothing else removes them, so without it they outlive the campaign permanently.
-->

## Completed

<!-- newest first; one entry appended per task completion -->

### site-up-zz — Retire done plans · 2026-12-20

**Built:** Deleted the eight `docs/plans/site-up-*.md` plans and regenerated the okq index. PR #9, `c4cac32`.
**Key files:** `docs/plans/index.md`
**Docs:** none
**Follow-ups / deviations:** none. This completion had no plan left to mark done, so that step was skipped.

### site-up-07 — Cloudflare Worker deploy and Neon provisioning · 2026-12-20

**Built:** `.github/workflows/deploy.yml` copies colour-and-beauty: pinned SHAs and a non-cancelling `production-deploy` group. It installs and builds, checks the three secrets, runs `pnpm db:migrate`, then runs `wrangler deploy --message "main at <sha7>"`. `wrangler.jsonc` now sets `workers_dev` and observability. The production Neon project `apprendre-le-francais` (`twilight-mouse-32670573`, aws-us-east-2) is migrated. The Worker secret `DATABASE_URL` and the GitHub secrets `DATABASE_URL` and `CLOUDFLARE_ACCOUNT_ID` are set. The first deploy, from the ticket branch, is live at https://apprendre-le-francais.wishing-well.workers.dev, and a live mark round-tripped to Neon. PR #8, `711eef5`.
**Key files:** `.github/workflows/deploy.yml`, `wrangler.jsonc`
**Docs:** `README.md` Deploy section, the Deploy section of `docs/workflows/cicd.md`, `AGENTS.md` Build and Layout, and the `CHANGELOG.md` 2026-12-20 entry
**Follow-ups / deviations:** A human must create the `CLOUDFLARE_API_TOKEN` repository secret (Workers Scripts: Edit, Account Settings: Read). Until then, every push to `main` stops the deploy at its secrets check. Production Neon holds one test row (`savoir`) from verify. `/favicon.ico` returns 404.

### site-up-06 — Progress marks saved to Neon · 2026-12-20

**Built:** A "je le sais" `KnownToggle` sits on verb cards, pronoun cards and words, with "n / total" counts. Marks live in a TanStack Store backed by `localStorage` and sync through the `loadProgress` and `saveMark` server functions to Neon. Those use Drizzle and `neon-http`, and the schema is the `learners` and `progress` tables. Without a database, the server functions return `offline`. The `/?learner=<id>` carry link is adopted and then removed from the URL, and the home page has a "Sur un autre appareil" section that states the bearer warning. Also done: one shared `SpeakButton` with the speak and mark styles in `src/styles.css`, and `check:words` inside `pnpm check`. PR #7, `b51acb5`.
**Key files:** `src/db/schema.ts`, `drizzle/0000_learners_and_progress.sql`, `scripts/db-migrate.ts`, `src/server/progress.ts`, `src/lib/progress.ts`, `src/components/KnownToggle.tsx`, `.dev.vars.example`
**Docs:** `README.md`, `AGENTS.md` and `docs/workflows/cicd.md` cover the db scripts and local `.dev.vars`.
**Follow-ups / deviations:** A full round trip ran against a throwaway Neon project, which was then deleted. Marks only this browser holds are pushed up after the union merge. An unmark made offline is not retried, so a later merge can bring it back. The progress hooks wait for hydration, to avoid a mismatch on lazy routes.

### site-up-04 — Sweater-band verb cards · 2026-12-20

**Built:** The `/verbes` page shows the sweater-band `VerbCard`: a red header and a white-piped blue band with the lowercase infinitive and "n / 29". Below the band come tense chips, the conjugation table with a blue rule between singular and plural, and the example. Verbs are ordered action first, then helper, then core. The `verb`, `tense` and `pronoun` search params are typed, and bad values fall back to defaults and are cleaned from the URL. A learner flips with buttons, swipe, ←/→ and keys 1–5 (`@tanstack/react-hotkeys`). A pronoun row can be followed across verbs. The layout follows the three widths in the design doc. PR #6, `5898d87`.
**Key files:** `src/routes/verbes.tsx`, `src/components/VerbCard.tsx`, `src/components/VerbList.tsx`, `src/components/TenseTables.tsx`, `src/lib/verb-order.ts`, `src/lib/verb-search.ts`, `src/lib/verb-swipe.ts`, `src/styles/verbs.css`, `scripts/print-verb-forms.ts`
**Docs:** `docs/design/design-system.md`: the verb-card section is closed in favour of the sweater band, and the flag-cross specimen is kept as a record.
**Follow-ups / deviations:** All 870 forms were checked against standard tables, and none changed. travailler's example became "Je travaille en informatique." Flipping uses `replace` navigation, so Back leaves the page. `VerbCard` takes a `mark` prop as the slot for 06. `pnpm verbs:print` is not documented in `AGENTS.md` or `README.md`.

### site-up-05 — Vocabulary themes · 2026-12-20

**Built:** Three themes of word data, with stable theme-prefixed ids, notes and feminine forms: noel 38, travail 35 and voyage 38 words. Each theme page groups its words and has speak buttons. The ADR 0006 notice at the foot links to GitHub issues. `scripts/check-word-ids.ts` rejects a repeated id or one without its theme prefix. PR #5, `d189412`.
**Key files:** `src/data/words/*.ts`, `src/routes/mots.$theme.tsx`, `src/components/WordCard.tsx`, `src/components/WordSpeakButton.tsx`, `src/styles/words.css`, `scripts/check-word-ids.ts`
**Docs:** none. The references are named in each data file's header, per ADR 0006.
**Follow-ups / deviations:** Examples use spoken Quebec forms (pis, astheure, a dropped ne), and a line on the page says so. `WordSpeakButton` duplicates ticket 03's `SpeakButton`. The id check runs from no package script, so CI skips it. A native speaker should check "depuis à matin", "fromage en crottes", "pis la santé" and the note on the Saguenay–Lac-Saint-Jean tourtière.

### site-up-03 — Pronouns page · 2026-12-20

**Built:** The `/pronoms` page has nine pronoun cards (ids `pronom-je` to `pronom-elles`, typed as `PronounId`), the on-replaces-nous point, a tu-or-vous intro, and the pointing, question and glue words. Every French string has a hydration-safe speak button, the generic `src/components/SpeakButton.tsx`. PR #4, `543c8d4`.
**Key files:** `src/routes/pronoms.tsx`, `src/data/pronouns.ts`, `src/components/SpeakButton.tsx`, `src/styles/pronouns.css`
**Docs:** none
**Follow-ups / deviations:** "Où est la toilette?" stays, because Usito and the BDL accept the singular. The examples teach spoken forms ("Je veux pas ça."), with notes giving the written form. The `.speak-button` styles live in `pronouns.css`, so a shared home for them is a follow-up.

### site-up-01 — App shell and section routes · 2026-12-20

**Built:** Top bar with the lowercase wordmark. Five section tabs sit in a fixed bottom bar under 600px and move into the top bar from 600px. The home page has one card per section. Stub routes are `/pronoms`, `/verbes` and `/mots/$theme`, which accepts only `noel`, `travail` and `voyage` and shows not-found for anything else. Not-found and error pages keep the shell. PR #3, `b142469`.
**Key files:** `src/routes/__root.tsx`, `src/routes/index.tsx`, `src/routes/pronoms.tsx`, `src/routes/verbes.tsx`, `src/routes/mots.$theme.tsx`, `src/lib/sections.ts`, `src/styles.css`
**Docs:** `docs/design/design-system.md`, with the new layout tokens and the Stylesheets rule (`src/styles/<area>.css`)
**Follow-ups / deviations:** Each section has a short `tab` label, because "Moi et le travail" does not fit a phone tab. `/favicon.ico` returns 404. The `theme-color` meta tag keeps a raw hex value, because it cannot read a CSS variable.

### site-up-02 — GitHub Actions checks and forge docs · 2026-12-20

**Built:** `.github/workflows/checks.yml` runs Biome, okq `docs:check`, route generation, typecheck and build on every PR. Action SHAs are pinned, as in colour-and-beauty. `.source/workflows/pr.ts` is marked dormant, and `.claude/worktrees/` is gitignored. PR #2, `82d92ee`.
**Key files:** `.github/workflows/checks.yml`, `.source/workflows/pr.ts`, `.gitignore`
**Docs:** `AGENTS.md` (use `gh` until Source arrives), `README.md`, `docs/workflows/cicd.md`
**Follow-ups / deviations:** `docs:check` runs in CI on a sha256-pinned okq v0.5.0 Linux binary. Bump the version and the checksum together.
