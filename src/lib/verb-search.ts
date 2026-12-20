import { verbById } from '../data/verbs.ts';
import { type TenseId, tenses } from './conjugate.ts';

/** The `/verbes` search params. A missing or invalid value falls back when read. */
export type VerbSearch = {
  verb?: string;
  tense?: TenseId;
  /** Index into the six pronoun rows, highlighted across every verb. */
  pronoun?: number;
};

export const PRONOUN_COUNT = 6;

function isTenseId(value: unknown): value is TenseId {
  return tenses.some((tense) => tense.id === value);
}

function pronounIndex(value: unknown): number | undefined {
  const index = typeof value === 'string' && /^\d$/.test(value) ? Number(value) : value;
  return typeof index === 'number' && Number.isInteger(index) && index >= 0 && index < PRONOUN_COUNT
    ? index
    : undefined;
}

/** Keeps only the params that name a real verb, tense and pronoun row; drops the rest. */
export function validateVerbSearch(search: Record<string, unknown>): VerbSearch {
  const result: VerbSearch = {};
  if (typeof search.verb === 'string' && verbById(search.verb)) result.verb = search.verb;
  if (isTenseId(search.tense)) result.tense = search.tense;
  const pronoun = pronounIndex(search.pronoun);
  if (pronoun !== undefined) result.pronoun = pronoun;
  return result;
}
