---
type: adr
title: TanStack Start and the TanStack ecosystem
description: The app is a TanStack Start site, and reaches for a TanStack library before any other.
tags: [stack, frontend]
timestamp: 2026-12-20
---

# TanStack Start and the TanStack ecosystem

## Status

Accepted.

## Context

The site teaches Quebec French through short lessons, conjugation tables and a typing
drill. It has no accounts and no database. Each learner's progress stays in their own
browser. The owner wants to use as much of the TanStack ecosystem as fits.

## Decision

The app is a TanStack Start project (React, Vite), scaffolded with `@tanstack/cli` and
deployed as a Cloudflare Worker.

When a need comes up, use the TanStack library for it:

| Need                                            | Library                                      |
| ----------------------------------------------- | -------------------------------------------- |
| Pages, links, typed search params (verb, tense) | TanStack Router, file routes in `src/routes` |
| Server rendering and the Worker entry           | TanStack Start                               |
| The drill's answer field and its checks         | TanStack Form                                |
| Progress and settings, saved to `localStorage`  | TanStack Store                               |
| Flip keys on the verb tables                    | TanStack Hotkeys                             |

Add each library in the change that first uses it. `package.json` lists only what the
code imports.

Not used, because nothing here needs them: TanStack Query and TanStack DB (no server
data), TanStack Table (six-row tables), TanStack Virtual (short lists). Revisit Query
and DB if shared progress or accounts arrive.

Styling is plain CSS with custom properties. See
[the design system](../design/design-system.md).

## Consequences

One vendor's conventions cover routing, forms and state, so the docs and types line
up. Start renders on the server, so the site needs a Worker and cannot go on a plain
static host without a prerender step.
