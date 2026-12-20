---
type: adr
title: Progress saved in Neon Postgres under an anonymous learner id
description: Learners mark items they know; marks save in the browser first and sync to Neon Postgres under a random learner id, with no accounts.
tags: [stack, data]
timestamp: 2026-12-20
decided-by: /dev
ratified: false
wayfinder: site-up
grill-round: 1
needs-human: true
---

# Progress saved in Neon Postgres under an anonymous learner id

## Status

Proposed by `/dev` in an unattended run. A human has not ratified it. It supersedes in
part [ADR 0002](0002-tanstack-start-and-ecosystem.md), which said there was no
database and that progress stayed in the browser.

## Context

The owner asked for state saved in Neon Postgres. That request overrides ADR 0002's
"no database" line, but it does not say what is saved or whose it is. The grill asked:

> What exactly is written to Neon, and who does each row belong to? Name the concrete
> records, such as drill results, "verbs I've flipped", or a friend's saved word list.
> Then name how a learner is identified across devices or among friends: accounts, a
> shareable code, or one shared owner-only store. If the honest answer is "nothing
> yet", say so. In that case the database is a decision with no consumer, and revising
> ADR 0002 now would record a reversal the site doesn't need.

No document in the repo answers this question, so `/dev` decided it.

## Decision

- A learner can mark a verb, a pronoun or a vocabulary word as known ("je le sais").
  That mark is the only state the site saves.
- Two tables:
  - `learners`: `id`, `created_at`, `last_seen_at`.
  - `progress`: `learner_id`, `kind` (`verb`, `pronoun` or `word`), `item_id`,
    `status`, `updated_at`.
- There are no accounts, names, emails or passwords.
- The browser creates the learner id on the first mark. It is a random 128-bit value
  and is kept in `localStorage`.
- A carry link (`/?learner=<id>`) adopts the id on another device.
- A mark applies locally at once, through TanStack Store and `localStorage`, then syncs
  to Neon through a TanStack Start server function.
- When the database is unreachable or `DATABASE_URL` is unset, as in local dev, the site
  runs from `localStorage` alone.
- The Worker reaches Neon over HTTP with `@neondatabase/serverless`.
- Drizzle owns the schema and migrations, with a `pnpm db:migrate` script, the same as
  colour-and-beauty.
- An item id never changes once it ships. Vocabulary entries carry an id that does not
  depend on their French text, so a correction to a word keeps every mark on it.
- The typing drill named in ADR 0002 stays deferred.

## Consequences

- Progress follows a learner to another device without an account.
- The learner id is a bearer credential: anyone holding a carry link can read and
  overwrite that learner's marks.
- The write endpoint is public and unauthenticated, so anyone can create rows.
- Both of those trade-offs are deliberate, because a mark holds no personal data.
  Revisit them if names, shared lists or anything private is ever stored.
- The site now has a secret (`DATABASE_URL`), migrations and a migrate-before-deploy
  step. See [ADR 0005](0005-github-hosts-the-repository-ci-and-deploy-until-tanstack-source-access-arrives.md).
