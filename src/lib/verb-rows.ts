import { pronounRows } from '../data/pronouns.ts';
import type { Verb } from '../data/verbs.ts';
import { conjugate, IMPERSONAL_ROW, type TenseId, withPronoun } from './conjugate.ts';

export type VerbRow = {
  /** The row's pronoun as it is spoken, unique per row. */
  pronoun: string;
  /** Pronoun label for the row, shortened to "j'" where je elides. */
  label: string;
  /** The verb part alone, agreement marks included. Empty when the verb has no form here. */
  form: string;
  /** Pronoun and form together, as it is said. Empty when the verb has no form here. */
  phrase: string;
  /** False for the rows an impersonal verb such as falloir never uses. */
  used: boolean;
};

/** The six rows of one verb in one tense, in pronoun order. */
export function verbRows(verb: Verb, tense: TenseId): VerbRow[] {
  const forms = conjugate(verb, tense);
  return pronounRows.map((row, index) => {
    if (verb.impersonal) {
      const used = index === IMPERSONAL_ROW;
      // Impersonal verbs take il alone: il faut, never on faut.
      return used
        ? { pronoun: row.spoken, label: 'il', form: forms[index], phrase: `il ${forms[index]}`, used }
        : { pronoun: row.spoken, label: row.label, form: '', phrase: '', used };
    }
    const phrase = withPronoun(row.spoken, forms[index]);
    return {
      pronoun: row.spoken,
      label: phrase.startsWith("j'") ? "j'" : row.label,
      form: forms[index],
      phrase,
      used: true,
    };
  });
}
