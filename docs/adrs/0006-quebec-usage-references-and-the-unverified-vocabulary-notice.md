---
type: adr
title: Quebec usage references and the unverified vocabulary notice
description: Vocabulary follows Usito for everyday words and the OQLF for work terms, notes where speech differs, and says on the page that no native speaker has reviewed it yet.
tags: [content]
timestamp: 2026-12-20
decided-by: /dev
ratified: false
wayfinder: site-up
grill-round: 3
needs-human: true
---

# Quebec usage references and the unverified vocabulary notice

## Status

Proposed by `/dev` in an unattended run. A human has not ratified it.

## Context

`AGENTS.md` says "Write Quebec usage, and check every form before committing it". It
names no source and no checker. The Christmas, self-and-work and travel word lists are
written from scratch. The owner is a learner, and the site teaches their friends. The
grill asked:

> What is the source of truth for Quebec usage in the new vocabulary? Name the concrete
> reference or references and the rule that decides between them, for example: "OQLF
> Grand dictionnaire terminologique for work terms, Usito for everyday words, and a
> register note when the spoken form differs." Also say who signs off before content
> merges: the owner, a named native Quebec speaker, or no one. If it is no one, the
> site should mark the lists as unverified, and that is a decision to record rather
> than leave implied by the AGENTS.md line.

## Decision

- [Usito](https://usito.usherbrooke.ca), the Université de Sherbrooke dictionary of
  Quebec French, is the reference for everyday and family words, such as souper,
  dépanneur, magasiner, courriel, tuque and réveillon.
- The OQLF Grand dictionnaire terminologique and Banque de dépannage linguistique are
  the reference for work and technical terms, such as ingénieur logiciel and
  apprentissage automatique.
- Usito decides any word that is not a technical term.
- Where everyday speech differs from the reference, the entry teaches the spoken form
  and says so in its `note`. Examples are `on` for `nous`, and the anglicisms heard in
  Montreal tech offices.
- A `note` also marks a Quebec-and-France contrast. For example, souper is the evening
  meal in Quebec, where France says dîner.
- Every entry has a stable `id`, `fr`, `en` and an example sentence.
- A word that changes with gender carries both forms, as in ingénieur, ingénieure.
- Each vocabulary file names its references in a header comment.
- No native speaker reviews the content before it merges. Each vocabulary page carries
  one quiet line saying that the words are checked against Usito and the OQLF and not
  yet reviewed by a native speaker. The line links to the repository's GitHub issues
  for corrections.
- Remove that line only after a native speaker reviews the page.
- Generated verb forms follow standard conjugation, which is the same in Quebec. The
  implementing change checks each form against standard tables.

## Consequences

- A reader can see which words are spoken usage and which are the written norm.
- A mistake can still ship. The notice tells friends that the lists may contain one,
  and the issues link gives them a way to report it.
- The owner signs off on this policy at the campaign PR review.
