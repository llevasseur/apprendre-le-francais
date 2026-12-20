// Quebec usage is checked against Usito (usito.usherbrooke.ca). Where everyday speech differs
// from the written norm, the note teaches the spoken form, per docs/adrs/0006.

export type PronounRow = {
  /** Label shown in a conjugation table. */
  label: string;
  /** What gets spoken and drilled; the first pronoun of the label. */
  spoken: string;
  english: string;
};

/** The six conjugation rows, in the order every `Forms` tuple uses. */
export const pronounRows: readonly PronounRow[] = [
  { label: 'je', spoken: 'je', english: 'I' },
  { label: 'tu', spoken: 'tu', english: 'you' },
  { label: 'il / elle / on', spoken: 'on', english: 'he / she / we' },
  { label: 'nous', spoken: 'nous', english: 'we' },
  { label: 'vous', spoken: 'vous', english: 'you (pl. or formal)' },
  { label: 'ils / elles', spoken: 'ils', english: 'they' },
];

/** Stable ids for the nine pronoun cards; progress marks are keyed on these. */
export type PronounId = 'je' | 'tu' | 'il' | 'elle' | 'on' | 'nous' | 'vous' | 'ils' | 'elles';

export type PronounCard = {
  id: PronounId;
  fr: string;
  en: string;
  stressed: string;
  note: string;
  example: { fr: string; en: string };
};

export const pronounCards: readonly PronounCard[] = [
  {
    id: 'je',
    fr: 'je',
    en: 'I',
    stressed: 'moi',
    note: "Shrinks to j' before a vowel sound: j'aime, j'ai.",
    example: { fr: 'Je veux ça.', en: 'I want that.' },
  },
  {
    id: 'tu',
    fr: 'tu',
    en: 'you',
    stressed: 'toi',
    note: 'One person, informal. Quebec uses it readily, family always.',
    example: { fr: 'Tu veux ça?', en: 'Do you want that?' },
  },
  {
    id: 'il',
    fr: 'il',
    en: 'he, it',
    stressed: 'lui',
    note: 'Also "it" for a masculine thing. In casual speech it often sounds like i, as in « i travaille ici ».',
    example: { fr: 'Il travaille ici.', en: 'He works here.' },
  },
  {
    id: 'elle',
    fr: 'elle',
    en: 'she, it',
    stressed: 'elle',
    note: 'Also "it" for a feminine thing. In casual speech it often sounds like a, as in « a parle français ».',
    example: { fr: 'Elle parle français.', en: 'She speaks French.' },
  },
  {
    id: 'on',
    fr: 'on',
    en: 'we, one',
    stressed: 'nous',
    note: 'In speech this replaces nous almost everywhere. Same verb form as il and elle. Stressed, Quebec says nous autres: Nous autres, on part.',
    example: { fr: 'On va manger.', en: "We're going to eat." },
  },
  {
    id: 'nous',
    fr: 'nous',
    en: 'we',
    stressed: 'nous',
    note: 'Written and formal. You will read it more than you say it.',
    example: { fr: 'Nous sommes ici.', en: 'We are here.' },
  },
  {
    id: 'vous',
    fr: 'vous',
    en: 'you',
    stressed: 'vous',
    note: 'Several people, or one person you want to be polite with: hotel staff, a stranger. To a group, Quebec often says vous autres.',
    example: { fr: 'Vous avez une chambre?', en: 'Do you have a room?' },
  },
  {
    id: 'ils',
    fr: 'ils',
    en: 'they',
    stressed: 'eux',
    note: 'A group with at least one male in it, or masculine things. Stressed, Quebec often says eux autres.',
    example: { fr: 'Ils arrivent demain.', en: 'They arrive tomorrow.' },
  },
  {
    id: 'elles',
    fr: 'elles',
    en: 'they',
    stressed: 'elles',
    note: 'A group that is all female, or feminine things.',
    example: { fr: 'Elles sont là.', en: 'They are there.' },
  },
];

export type Word = {
  fr: string;
  en: string;
  example: { fr: string; en: string };
  /** What the speak button reads when `fr` is not plain speech, as in "ne … pas". */
  spoken?: string;
  note?: string;
};

export const pointingWords: readonly Word[] = [
  { fr: 'ça', en: 'this, that', example: { fr: 'Je veux ça.', en: 'I want that.' } },
  { fr: 'ici', en: 'here', example: { fr: 'On mange ici.', en: "We're eating here." } },
  { fr: 'là', en: 'there', example: { fr: 'Mets ça là.', en: 'Put that there.' } },
  {
    fr: 'comme ça',
    en: 'like this',
    example: { fr: 'Je fais comme ça?', en: 'Do I do it like this?' },
  },
  { fr: 'un autre', en: 'another one', example: { fr: 'Un autre, merci.', en: 'Another one, thanks.' } },
];

export const questionWords: readonly Word[] = [
  {
    fr: 'où',
    en: 'where',
    example: { fr: 'Où est la toilette?', en: 'Where is the washroom?' },
    note: 'Usito gives the singular la toilette as common in Quebec. France says les toilettes.',
  },
  { fr: 'quoi', en: 'what', example: { fr: 'Tu veux quoi?', en: 'What do you want?' } },
  { fr: 'combien', en: 'how much', example: { fr: "C'est combien?", en: 'How much is it?' } },
  { fr: 'quand', en: 'when', example: { fr: 'On part quand?', en: 'When are we leaving?' } },
  { fr: 'qui', en: 'who', example: { fr: "C'est qui?", en: 'Who is that?' } },
  { fr: 'pourquoi', en: 'why', example: { fr: 'Pourquoi pas?', en: 'Why not?' } },
  { fr: 'comment', en: 'how', example: { fr: 'Comment on dit ça?', en: 'How do you say that?' } },
];

export const glueWords: readonly Word[] = [
  {
    fr: 'ne … pas',
    en: 'not',
    spoken: 'ne pas',
    example: { fr: 'Je veux pas ça.', en: "I don't want that." },
    note: 'In speech the ne drops, as here. Written, it stays: Je ne veux pas ça.',
  },
  { fr: 'et', en: 'and', example: { fr: 'Ça et ça.', en: 'This and that.' } },
  { fr: 'ou', en: 'or', example: { fr: 'Ici ou là?', en: 'Here or there?' } },
  {
    fr: 'avec',
    en: 'with',
    example: { fr: 'Avec ça.', en: 'With that.' },
    note: 'At a counter, Avec ça? means "Anything else?"',
  },
  { fr: 'sans', en: 'without', example: { fr: 'Sans ça.', en: 'Without that.' } },
  { fr: 'aussi', en: 'too, also', example: { fr: 'Moi aussi.', en: 'Me too.' } },
  { fr: 'encore', en: 'again, more', example: { fr: 'Encore un peu.', en: 'A little more.' } },
  {
    fr: "s'il vous plaît",
    en: 'please',
    example: { fr: "Ça, s'il vous plaît.", en: 'That one, please.' },
    note: "To a friend: s'il te plaît.",
  },
];
