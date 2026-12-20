// Each English helper verb and the French card or tense that does its job.
// Quebec usage is checked against Usito (ADR 0006).
import type { TenseId } from '../lib/conjugate.ts';

/** A place on /verbes. Without a verb it keeps the current one; without a tense, the current tense. */
export type HelperTarget = { label: string; verb?: string; tense?: TenseId };

export type EnglishHelper = {
  english: string;
  /** Where French does the job. A tense alone means it is a tense of any verb, not a verb of its own. */
  targets: readonly HelperTarget[];
  note?: string;
  example: { fr: string; en: string };
};

export const englishHelpers: readonly EnglishHelper[] = [
  {
    english: 'be',
    targets: [{ label: 'être', verb: 'etre' }],
    example: { fr: 'Je suis là.', en: "I'm here." },
  },
  {
    english: 'have',
    targets: [
      { label: 'avoir', verb: 'avoir' },
      { label: 'passé composé', tense: 'passe' },
    ],
    note: '"I have eaten" is the passé composé, built on avoir or être.',
    example: { fr: "J'ai mangé.", en: 'I have eaten.' },
  },
  {
    english: 'do',
    targets: [{ label: 'faire', verb: 'faire' }],
    note: 'Only for doing something. Questions and negatives need no helper: a rising voice, or ne… pas.',
    example: { fr: 'Tu parles français?', en: 'Do you speak French?' },
  },
  {
    english: 'will',
    targets: [{ label: 'futur proche', tense: 'futur' }],
    note: 'Aller plus the infinitive. Quebec speech uses it far more than the futur simple.',
    example: { fr: 'Je vais partir demain.', en: 'I will leave tomorrow.' },
  },
  {
    english: 'would',
    targets: [{ label: 'conditionnel', tense: 'conditionnel' }],
    example: { fr: "J'aimerais ça.", en: 'I would like that.' },
  },
  {
    english: 'shall',
    targets: [{ label: 'aller, présent', verb: 'aller', tense: 'present' }],
    note: 'No helper: on and the présent, asked with a rising voice.',
    example: { fr: 'On y va?', en: 'Shall we go?' },
  },
  {
    english: 'should',
    targets: [{ label: 'devoir, conditionnel', verb: 'devoir', tense: 'conditionnel' }],
    example: { fr: 'Tu devrais venir.', en: 'You should come.' },
  },
  {
    english: 'can',
    targets: [
      { label: 'pouvoir', verb: 'pouvoir' },
      { label: 'savoir', verb: 'savoir' },
    ],
    note: 'Savoir for a skill you learned.',
    example: { fr: 'Je sais nager.', en: 'I can swim.' },
  },
  {
    english: 'could',
    targets: [{ label: 'pouvoir, conditionnel', verb: 'pouvoir', tense: 'conditionnel' }],
    example: { fr: "Tu pourrais m'aider?", en: 'Could you help me?' },
  },
  {
    english: 'may',
    targets: [{ label: 'pouvoir', verb: 'pouvoir', tense: 'present' }],
    note: 'For permission.',
    example: { fr: 'Je peux entrer?', en: 'May I come in?' },
  },
  {
    english: 'might',
    targets: [{ label: 'pouvoir, conditionnel', verb: 'pouvoir', tense: 'conditionnel' }],
    note: "Or peut-être: « Peut-être qu'il va neiger. »",
    example: { fr: 'Il pourrait neiger.', en: 'It might snow.' },
  },
  {
    english: 'must',
    targets: [
      { label: 'devoir', verb: 'devoir' },
      { label: 'il faut', verb: 'falloir' },
    ],
    example: { fr: 'Il faut réserver.', en: 'You must book ahead.' },
  },
  {
    english: 'ought to',
    targets: [{ label: 'devoir, conditionnel', verb: 'devoir', tense: 'conditionnel' }],
    note: 'The same as should.',
    example: { fr: 'On devrait partir.', en: 'We ought to leave.' },
  },
  {
    english: 'need',
    targets: [{ label: 'avoir besoin de', verb: 'avoir-besoin-de' }],
    example: { fr: "J'ai besoin d'aide.", en: 'I need help.' },
  },
  {
    english: 'dare',
    targets: [{ label: 'oser', verb: 'oser' }],
    example: { fr: "Je n'ose pas lui demander.", en: "I don't dare ask." },
  },
  {
    english: 'used to',
    targets: [{ label: 'imparfait', tense: 'imparfait' }],
    example: { fr: 'Je travaillais à Montréal.', en: 'I used to work in Montreal.' },
  },
];
