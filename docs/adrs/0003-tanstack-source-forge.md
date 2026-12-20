---
type: adr
title: TanStack Source is the forge
description: The repository, pull requests and CI live on TanStack Source, driven by the src CLI.
tags: [process, ci]
timestamp: 2026-12-20
---

# TanStack Source is the forge

## Status

Accepted, not yet in effect. The owner is on the TanStack Source waitlist. Until access
arrives, [ADR 0005](0005-github-hosts-the-repository-ci-and-deploy-until-tanstack-source-access-arrives.md)
supersedes it in part: the repository, CI and deploy live on GitHub. The service is in
private beta, so expect its commands to change.

## Context

The owner has private beta access to TanStack Source, a git forge with its own CI, and
wants this project to run on it from the first commit.

## Decision

- The repository is public on TanStack Source. `origin` points there.
- Use `src` where another repo would use `gh`. It takes the same commands and flags.
- CI is TypeScript in `.source/workflows/`. There is no `.github/` folder.
- Each CI job lists the hosts it may reach in `egress`. Add a host in the same change
  as the step that needs it.

[The CI/CD workflow](../workflows/cicd.md) has the commands.

## Consequences

CI config is typed and can run on a laptop with `src ci run`. The beta may break or
change commands, and fewer people know the tool than know GitHub. GitHub sync can
mirror the repository later if friends want to contribute from there.
