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

export type PronounCard = {
  fr: string;
  en: string;
  stressed: string;
  note: string;
  example: { fr: string; en: string };
};

export const pronounCards: readonly PronounCard[] = [
  {
    fr: 'je',
    en: 'I',
    stressed: 'moi',
    note: "Shrinks to j' before a vowel sound: j'aime, j'ai.",
    example: { fr: 'Je veux ça.', en: 'I want that.' },
  },
  {
    fr: 'tu',
    en: 'you',
    stressed: 'toi',
    note: 'One person, informal. Quebec uses it readily, family always.',
    example: { fr: 'Tu veux ça?', en: 'Do you want that?' },
  },
  {
    fr: 'il',
    en: 'he, it',
    stressed: 'lui',
    note: 'Also "it" for a masculine thing.',
    example: { fr: 'Il travaille ici.', en: 'He works here.' },
  },
  {
    fr: 'elle',
    en: 'she, it',
    stressed: 'elle',
    note: 'Also "it" for a feminine thing.',
    example: { fr: 'Elle parle français.', en: 'She speaks French.' },
  },
  {
    fr: 'on',
    en: 'we, one',
    stressed: 'nous',
    note: 'In speech this replaces nous almost everywhere. Same verb form as il and elle.',
    example: { fr: 'On va manger.', en: "We're going to eat." },
  },
  {
    fr: 'nous',
    en: 'we',
    stressed: 'nous',
    note: 'Written and formal. You will read it more than you say it.',
    example: { fr: 'Nous sommes ici.', en: 'We are here.' },
  },
  {
    fr: 'vous',
    en: 'you',
    stressed: 'vous',
    note: 'Several people, or one person you want to be polite with: hotel staff, a stranger.',
    example: { fr: 'Vous avez une chambre?', en: 'Do you have a room?' },
  },
  {
    fr: 'ils',
    en: 'they',
    stressed: 'eux',
    note: 'A group with at least one male in it, or masculine things.',
    example: { fr: 'Ils arrivent demain.', en: 'They arrive tomorrow.' },
  },
  {
    fr: 'elles',
    en: 'they',
    stressed: 'elles',
    note: 'A group that is all female, or feminine things.',
    example: { fr: 'Elles sont là.', en: 'They are there.' },
  },
];

export type Word = { fr: string; en: string; example: { fr: string; en: string } };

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
  { fr: 'où', en: 'where', example: { fr: 'Où est la toilette?', en: 'Where is the washroom?' } },
  { fr: 'quoi', en: 'what', example: { fr: 'Tu veux quoi?', en: 'What do you want?' } },
  { fr: 'combien', en: 'how much', example: { fr: "C'est combien?", en: 'How much is it?' } },
  { fr: 'quand', en: 'when', example: { fr: 'On part quand?', en: 'When are we leaving?' } },
  { fr: 'qui', en: 'who', example: { fr: "C'est qui?", en: 'Who is that?' } },
  { fr: 'pourquoi', en: 'why', example: { fr: 'Pourquoi pas?', en: 'Why not?' } },
  { fr: 'comment', en: 'how', example: { fr: 'Comment on dit ça?', en: 'How do you say that?' } },
];

export const glueWords: readonly Word[] = [
  { fr: 'ne … pas', en: 'not', example: { fr: 'Je ne veux pas ça.', en: "I don't want that." } },
  { fr: 'et', en: 'and', example: { fr: 'Ça et ça.', en: 'This and that.' } },
  { fr: 'ou', en: 'or', example: { fr: 'Ici ou là?', en: 'Here or there?' } },
  { fr: 'avec', en: 'with', example: { fr: 'Avec ça.', en: 'With that.' } },
  { fr: 'sans', en: 'without', example: { fr: 'Sans ça.', en: 'Without that.' } },
  { fr: 'aussi', en: 'too, also', example: { fr: 'Moi aussi.', en: 'Me too.' } },
  { fr: 'encore', en: 'again, more', example: { fr: 'Encore un peu.', en: 'A little more.' } },
  {
    fr: "s'il vous plaît",
    en: 'please',
    example: { fr: "Ça, s'il vous plaît.", en: 'That one, please.' },
  },
];
