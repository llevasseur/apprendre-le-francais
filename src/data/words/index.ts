import type { Theme } from '../../lib/sections.ts';
import { adverbes } from './adverbes.ts';
import { noel } from './noel.ts';
import { travail } from './travail.ts';
import type { ThemeWords, Word, WordSetId } from './types.ts';
import { voyage } from './voyage.ts';

export const wordThemes: Record<Theme, ThemeWords> = { noel, travail, voyage };

/** Every set of word cards: the /mots themes and the adverbs page. They share one id space. */
export const wordSets: readonly ThemeWords[] = [...Object.values(wordThemes), adverbes];

export function wordsOf(theme: ThemeWords): Word[] {
  return theme.groups.flatMap((group) => group.words);
}

/**
 * Every problem with the word ids, as readable lines: an id used twice anywhere, or an id
 * that does not start with its own set. Empty when the ids are sound.
 */
export function wordIdProblems(): string[] {
  const problems: string[] = [];
  const seen = new Map<string, WordSetId>();
  for (const set of wordSets) {
    for (const word of wordsOf(set)) {
      const earlier = seen.get(word.id);
      if (earlier) {
        problems.push(`${word.id} appears in ${earlier} and again in ${set.theme}`);
      }
      seen.set(word.id, set.theme);
      if (!word.id.startsWith(`${set.theme}-`)) {
        problems.push(`${word.id} is in ${set.theme} but does not start with "${set.theme}-"`);
      }
    }
  }
  return problems;
}
