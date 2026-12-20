---
type: plan
title: site-up-zz — Retire done plans
description: Final ticket of the site-up wayfinder; deletes every site-up plan, its own included.
tags: [wayfinder]
timestamp: 2026-12-20
---

# site-up-zz — Retire done plans

**Wayfinder:** `site-up`
**Branch:** `task/site-up-zz-retire-done-plans`
**Status:** active

## Criteria

Run only when every other `site-up` ticket has landed on `wayfinder/site-up`.

1. Delete every `docs/plans/site-up-*.md`, this file included.
2. Leave `docs/plans/wayfinder-site-up.md` (the map) for the wayfinder's Close operation.
3. Regenerate the docs index with `okq --bundle docs index`, then
   `okq --bundle docs index --check` until clean.

## Verify

`pnpm docs:check` and `okq --bundle docs validate` pass. `ls docs/plans` shows only the map.
