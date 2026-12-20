import { pronounRows } from '../data/pronouns.ts';
import type { Verb } from '../data/verbs.ts';
import { conjugate, type TenseId, withPronoun } from './conjugate.ts';

export type VerbRow = {
  /** The row's pronoun as it is spoken, unique per row: "je", "tu", "on"... */
  pronoun: string;
  /** Pronoun label for the row, shortened to "j'" where je elides. */
  label: string;
  /** The verb part alone, agreement marks included. */
  form: string;
  /** Pronoun and form together, as it is said: "j'ai été", "on est allé(e)". */
  phrase: string;
};

/** The six rows of one verb in one tense, in pronoun order. */
export function verbRows(verb: Verb, tense: TenseId): VerbRow[] {
  const forms = conjugate(verb, tense);
  return pronounRows.map((row, index) => {
    const phrase = withPronoun(row.spoken, forms[index]);
    return { pronoun: row.spoken, label: phrase.startsWith("j'") ? "j'" : row.label, form: forms[index], phrase };
  });
}
