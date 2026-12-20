import type { Theme } from '../../lib/sections.ts';
import { noel } from './noel.ts';
import { travail } from './travail.ts';
import type { ThemeWords, Word } from './types.ts';
import { voyage } from './voyage.ts';

export const wordThemes: Record<Theme, ThemeWords> = { noel, travail, voyage };

export function wordsOf(theme: ThemeWords): Word[] {
  return theme.groups.flatMap((group) => group.words);
}

/**
 * Every problem with the word ids, as readable lines: an id used twice anywhere, or an id
 * that does not start with its own theme. Empty when the ids are sound.
 */
export function wordIdProblems(): string[] {
  const problems: string[] = [];
  const seen = new Map<string, Theme>();
  for (const theme of Object.values(wordThemes)) {
    for (const word of wordsOf(theme)) {
      const earlier = seen.get(word.id);
      if (earlier) {
        problems.push(`${word.id} appears in ${earlier} and again in ${theme.theme}`);
      }
      seen.set(word.id, theme.theme);
      if (!word.id.startsWith(`${theme.theme}-`)) {
        problems.push(`${word.id} is in ${theme.theme} but does not start with "${theme.theme}-"`);
      }
    }
  }
  return problems;
}
