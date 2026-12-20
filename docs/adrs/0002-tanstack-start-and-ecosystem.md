---
type: adr
title: TanStack Start and the TanStack ecosystem
description: The app is a TanStack Start site, and reaches for a TanStack library before any other.
tags: [stack, frontend]
timestamp: 2026-12-20
---

# TanStack Start and the TanStack ecosystem

## Status

Accepted. Revised 2026-12-20: [ADR 0004](0004-progress-saved-in-neon-postgres-under-an-anonymous-learner-id.md)
supersedes the lines that said the site has no database and keeps progress only in the
browser.

## Context

The site teaches Quebec French through short lessons, conjugation tables and a typing
drill. It has no accounts. Progress marks save in the browser first and sync to Neon
Postgres under an anonymous learner id (ADR 0004). The owner wants to use as much of
the TanStack ecosystem as fits.

## Decision

The app is a TanStack Start project (React, Vite), scaffolded with `@tanstack/cli` and
deployed as a Cloudflare Worker.

When a need comes up, use the TanStack library for it:

| Need                                            | Library                                      |
| ----------------------------------------------- | -------------------------------------------- |
| Pages, links, typed search params (verb, tense) | TanStack Router, file routes in `src/routes` |
| Server rendering and the Worker entry           | TanStack Start                               |
| The drill's answer field and its checks         | TanStack Form                                |
| Progress and settings, in the browser           | TanStack Store                               |
| Saving progress to Neon                         | TanStack Start server functions              |
| Flip keys on the verb tables                    | TanStack Hotkeys                             |

Add each library in the change that first uses it. `package.json` lists only what the
code imports.

Not used, because nothing here needs them: TanStack Table (six-row tables) and TanStack
Virtual (short lists). TanStack Query and TanStack DB stay out while the only server data
is one learner's own marks, which the browser already holds. Revisit them if shared
progress or accounts arrive.

Styling is plain CSS with custom properties. See
[the design system](../design/design-system.md).

## Consequences

One vendor's conventions cover routing, forms and state, so the docs and types line
up. Start renders on the server, so the site needs a Worker and cannot go on a plain
static host without a prerender step.
