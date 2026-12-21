import type { Theme } from '../../lib/sections.ts';

/** A vocabulary theme under /mots, or the adverbs page, which shares the word cards. */
export type WordSetId = Theme | 'adverbes';

export type Example = {
  fr: string;
  en: string;
};

export type Word = {
  /**
   * Stable key, prefixed with its word set. It never changes once shipped, even when `fr` is
   * corrected, because saved progress is keyed by it (ADR 0004).
   */
  id: `${WordSetId}-${string}`;
  /** The word or phrase, masculine form first when it has two. */
  fr: string;
  /** The feminine form, for a word that changes with gender. Shown as "fr, feminine". */
  feminine?: string;
  en: string;
  example: Example;
  /** Register, a Quebec and France contrast, or how people actually say it. */
  note?: string;
};

export type WordGroup = {
  id: string;
  fr: string;
  en: string;
  /** A line under the group heading that applies to every word in the group. */
  note?: string;
  words: readonly Word[];
};

export type ThemeWords = {
  theme: WordSetId;
  intro: string;
  groups: readonly WordGroup[];
};
