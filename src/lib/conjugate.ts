import type { Forms, Verb } from '../data/verbs.ts';
import { verbById } from '../data/verbs.ts';

export type TenseId = 'present' | 'passe' | 'imparfait' | 'futur' | 'conditionnel';

export type Tense = { id: TenseId; name: string; meaning: string };

export const tenses: readonly Tense[] = [
  { id: 'present', name: 'Présent', meaning: 'I do, I am doing' },
  { id: 'passe', name: 'Passé composé', meaning: 'I did' },
  { id: 'imparfait', name: 'Imparfait', meaning: 'I was doing, I used to' },
  { id: 'futur', name: 'Futur proche', meaning: 'I am going to, I will' },
  { id: 'conditionnel', name: 'Conditionnel', meaning: 'I would' },
];

/** Shared by the imparfait and the conditionnel. */
const ENDINGS: Forms = ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'];

/** Agreement shown on the participle of an être verb, per pronoun row. */
const AGREEMENT: Forms = ['(e)', '(e)', '(e)', '(e)s', '(e)(s)', '(e)s'];

function map(fn: (index: number) => string): Forms {
  return [fn(0), fn(1), fn(2), fn(3), fn(4), fn(5)];
}

function required(id: string): Verb {
  const verb = verbById(id);
  if (!verb) throw new Error(`Missing verb data: ${id}`);
  return verb;
}

/** The il / elle / on row, the only one an impersonal verb uses. */
export const IMPERSONAL_ROW = 2;

/** The verb part of each row, without its pronoun. An impersonal verb's unused rows are empty. */
export function conjugate(verb: Verb, tense: TenseId): Forms {
  const forms = verbForms(verb, tense);
  // The futur proche ends with the infinitive, which already carries the tail.
  const tail = verb.tail && tense !== 'futur' ? ` ${verb.tail}` : '';
  return map((i) => (verb.impersonal && i !== IMPERSONAL_ROW ? '' : `${forms[i]}${tail}`));
}

function verbForms(verb: Verb, tense: TenseId): Forms {
  switch (tense) {
    case 'present':
      return verb.present;
    case 'passe': {
      const auxiliary = required(verb.auxiliary === 'être' ? 'etre' : 'avoir').present;
      return map((i) => {
        const agreement = verb.auxiliary === 'être' ? AGREEMENT[i] : '';
        return `${auxiliary[i]} ${verb.participle}${agreement}`;
      });
    }
    case 'imparfait': {
      const { imparfait } = verb;
      return typeof imparfait === 'string' ? map((i) => `${imparfait}${ENDINGS[i]}`) : imparfait;
    }
    case 'futur': {
      const aller = required('aller').present;
      return map((i) => `${aller[i]} ${verb.infinitive}`);
    }
    case 'conditionnel':
      return map((i) => `${verb.futureStem}${ENDINGS[i]}`);
  }
}

const VOWEL_START = /^[aeiouyàâéèêëîïôûh]/i;

/** Joins a pronoun and a verb form, turning "je" into "j'" before a vowel sound. */
export function withPronoun(pronoun: string, form: string): string {
  if (pronoun === 'je' && VOWEL_START.test(form)) return `j'${form}`;
  return `${pronoun} ${form}`;
}

/** Strips the agreement marks so a phrase can be spoken or compared. */
export function plain(form: string): string {
  return form
    .replace(/\(e\)|\(s\)|\(e\)s/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function stripAccents(text: string): string {
  return text.normalize('NFD').replace(/[̀-ͯ]/g, '');
}
