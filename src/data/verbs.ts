/** Six present-tense forms: je, tu, il/elle/on, nous, vous, ils/elles. */
export type Forms = readonly [string, string, string, string, string, string];

export type Verb = {
  id: string;
  infinitive: string;
  english: string;
  group: 'core' | 'helper' | 'action';
  present: Forms;
  participle: string;
  auxiliary: 'avoir' | 'être';
  /** Imparfait stem, or all six forms when the spelling shifts (manger). */
  imparfait: string | Forms;
  /** Stem shared by the futur simple and the conditionnel. */
  futureStem: string;
  example: { fr: string; en: string };
  /** Words after the verb in every tense, as "besoin de" in avoir besoin de. The infinitive already ends with them. */
  tail?: string;
  /** Used only with impersonal il, as in il faut. Only the il row has forms; the other five show none. */
  impersonal?: true;
  /** A usage line shown on the card under the gloss. */
  note?: string;
};

/** The present forms of an impersonal verb: the il row alone. */
function ilOnly(form: string): Forms {
  return ['', '', form, '', '', ''];
}

type Extra = Pick<Verb, 'english' | 'example'> & Partial<Pick<Verb, 'auxiliary' | 'group'>>;

function regularEr(infinitive: string, extra: Extra): Verb {
  const stem = infinitive.slice(0, -2);
  return {
    id: infinitive,
    infinitive,
    group: 'action',
    auxiliary: 'avoir',
    present: [`${stem}e`, `${stem}es`, `${stem}e`, `${stem}ons`, `${stem}ez`, `${stem}ent`],
    participle: `${stem}é`,
    imparfait: stem,
    futureStem: infinitive,
    ...extra,
  };
}

export const verbs: readonly Verb[] = [
  {
    id: 'etre',
    infinitive: 'être',
    english: 'to be',
    group: 'core',
    present: ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'],
    participle: 'été',
    auxiliary: 'avoir',
    imparfait: 'ét',
    futureStem: 'ser',
    example: { fr: 'Je suis fatigué.', en: 'I am tired.' },
  },
  {
    id: 'avoir',
    infinitive: 'avoir',
    english: 'to have',
    group: 'core',
    present: ['ai', 'as', 'a', 'avons', 'avez', 'ont'],
    participle: 'eu',
    auxiliary: 'avoir',
    imparfait: 'av',
    futureStem: 'aur',
    example: { fr: "J'ai faim.", en: 'I am hungry. (I have hunger.)' },
  },
  {
    id: 'aller',
    infinitive: 'aller',
    english: 'to go',
    group: 'helper',
    present: ['vais', 'vas', 'va', 'allons', 'allez', 'vont'],
    participle: 'allé',
    auxiliary: 'être',
    imparfait: 'all',
    futureStem: 'ir',
    example: { fr: 'Je vais prendre ça.', en: "I'm going to take that." },
  },
  {
    id: 'faire',
    infinitive: 'faire',
    english: 'to do, to make',
    group: 'core',
    present: ['fais', 'fais', 'fait', 'faisons', 'faites', 'font'],
    participle: 'fait',
    auxiliary: 'avoir',
    imparfait: 'fais',
    futureStem: 'fer',
    example: { fr: "Qu'est-ce que tu fais?", en: 'What are you doing?' },
  },
  {
    id: 'vouloir',
    infinitive: 'vouloir',
    english: 'to want',
    group: 'helper',
    present: ['veux', 'veux', 'veut', 'voulons', 'voulez', 'veulent'],
    participle: 'voulu',
    auxiliary: 'avoir',
    imparfait: 'voul',
    futureStem: 'voudr',
    example: { fr: 'Je veux acheter ça.', en: 'I want to buy that.' },
  },
  {
    id: 'pouvoir',
    infinitive: 'pouvoir',
    english: 'to be able to, can',
    group: 'helper',
    present: ['peux', 'peux', 'peut', 'pouvons', 'pouvez', 'peuvent'],
    participle: 'pu',
    auxiliary: 'avoir',
    imparfait: 'pouv',
    futureStem: 'pourr',
    example: { fr: 'On peut manger ici?', en: 'Can we eat here?' },
  },
  {
    id: 'devoir',
    infinitive: 'devoir',
    english: 'to have to, must',
    group: 'helper',
    present: ['dois', 'dois', 'doit', 'devons', 'devez', 'doivent'],
    participle: 'dû',
    auxiliary: 'avoir',
    imparfait: 'dev',
    futureStem: 'devr',
    example: { fr: 'Je dois partir.', en: 'I have to leave.' },
  },
  {
    id: 'falloir',
    infinitive: 'falloir',
    english: 'must, to have to (il faut)',
    group: 'helper',
    impersonal: true,
    present: ilOnly('faut'),
    participle: 'fallu',
    auxiliary: 'avoir',
    imparfait: 'fall',
    futureStem: 'faudr',
    example: { fr: "Il faut que j'y aille.", en: 'I have to go.' },
    note: 'Only with il: il faut, never je faut. Casual Quebec speech drops the il: « Faut y aller. »',
  },
  {
    id: 'avoir-besoin-de',
    infinitive: 'avoir besoin de',
    english: 'to need',
    group: 'helper',
    present: ['ai', 'as', 'a', 'avons', 'avez', 'ont'],
    participle: 'eu',
    auxiliary: 'avoir',
    imparfait: 'av',
    futureStem: 'aur',
    tail: 'besoin de',
    example: { fr: "J'ai besoin d'aide.", en: 'I need help.' },
    note: "Only avoir changes; besoin de stays put. Casual Quebec speech also says « j'ai de besoin ».",
  },
  regularEr('oser', {
    english: 'to dare',
    group: 'helper',
    example: { fr: "Je n'ose pas lui demander.", en: "I don't dare ask." },
  }),
  {
    id: 'savoir',
    infinitive: 'savoir',
    english: 'to know (a fact, how to)',
    group: 'action',
    present: ['sais', 'sais', 'sait', 'savons', 'savez', 'savent'],
    participle: 'su',
    auxiliary: 'avoir',
    imparfait: 'sav',
    futureStem: 'saur',
    example: { fr: 'Je ne sais pas.', en: "I don't know." },
  },
  regularEr('aimer', {
    english: 'to like, to love',
    example: { fr: "J'aime ça.", en: 'I like that.' },
  }),
  regularEr('parler', {
    english: 'to speak, to talk',
    example: { fr: 'Je parle un peu français.', en: 'I speak a little French.' },
  }),
  {
    ...regularEr('manger', {
      english: 'to eat',
      example: { fr: 'On mange ici.', en: "We're eating here." },
    }),
    present: ['mange', 'manges', 'mange', 'mangeons', 'mangez', 'mangent'],
    imparfait: ['mangeais', 'mangeais', 'mangeait', 'mangions', 'mangiez', 'mangeaient'],
  },
  {
    id: 'boire',
    infinitive: 'boire',
    english: 'to drink',
    group: 'action',
    present: ['bois', 'bois', 'boit', 'buvons', 'buvez', 'boivent'],
    participle: 'bu',
    auxiliary: 'avoir',
    imparfait: 'buv',
    futureStem: 'boir',
    example: { fr: "Qu'est-ce que tu bois?", en: 'What are you drinking?' },
  },
  {
    id: 'prendre',
    infinitive: 'prendre',
    english: 'to take, to have (food)',
    group: 'action',
    present: ['prends', 'prends', 'prend', 'prenons', 'prenez', 'prennent'],
    participle: 'pris',
    auxiliary: 'avoir',
    imparfait: 'pren',
    futureStem: 'prendr',
    example: { fr: 'Je prends ça.', en: "I'll take that." },
  },
  regularEr('chercher', {
    english: 'to look for',
    example: { fr: 'Je cherche la salle de bain.', en: "I'm looking for the bathroom." },
  }),
  regularEr('trouver', {
    english: 'to find',
    example: { fr: 'Je ne trouve pas ça.', en: "I can't find that." },
  }),
  {
    ...regularEr('acheter', {
      english: 'to buy',
      example: { fr: "J'achète ça.", en: "I'm buying that." },
    }),
    present: ['achète', 'achètes', 'achète', 'achetons', 'achetez', 'achètent'],
    futureStem: 'achèter',
  },
  {
    ...regularEr('payer', {
      english: 'to pay',
      example: { fr: 'Je paie par carte.', en: "I'm paying by card." },
    }),
    present: ['paie', 'paies', 'paie', 'payons', 'payez', 'paient'],
    futureStem: 'paier',
  },
  regularEr('donner', {
    english: 'to give',
    example: { fr: 'Tu me donnes ça?', en: 'Will you give me that?' },
  }),
  {
    id: 'voir',
    infinitive: 'voir',
    english: 'to see',
    group: 'action',
    present: ['vois', 'vois', 'voit', 'voyons', 'voyez', 'voient'],
    participle: 'vu',
    auxiliary: 'avoir',
    imparfait: 'voy',
    futureStem: 'verr',
    example: { fr: 'Tu vois ça?', en: 'Do you see that?' },
  },
  {
    id: 'dire',
    infinitive: 'dire',
    english: 'to say, to tell',
    group: 'action',
    present: ['dis', 'dis', 'dit', 'disons', 'dites', 'disent'],
    participle: 'dit',
    auxiliary: 'avoir',
    imparfait: 'dis',
    futureStem: 'dir',
    example: { fr: 'Comment on dit ça?', en: 'How do you say that?' },
  },
  {
    id: 'comprendre',
    infinitive: 'comprendre',
    english: 'to understand',
    group: 'action',
    present: ['comprends', 'comprends', 'comprend', 'comprenons', 'comprenez', 'comprennent'],
    participle: 'compris',
    auxiliary: 'avoir',
    imparfait: 'compren',
    futureStem: 'comprendr',
    example: { fr: 'Je ne comprends pas.', en: "I don't understand." },
  },
  regularEr('penser', {
    english: 'to think',
    example: { fr: 'Je pense que oui.', en: 'I think so.' },
  }),
  {
    id: 'venir',
    infinitive: 'venir',
    english: 'to come',
    group: 'action',
    present: ['viens', 'viens', 'vient', 'venons', 'venez', 'viennent'],
    participle: 'venu',
    auxiliary: 'être',
    imparfait: 'ven',
    futureStem: 'viendr',
    example: { fr: 'Tu viens avec nous?', en: 'Are you coming with us?' },
  },
  {
    id: 'partir',
    infinitive: 'partir',
    english: 'to leave',
    group: 'action',
    present: ['pars', 'pars', 'part', 'partons', 'partez', 'partent'],
    participle: 'parti',
    auxiliary: 'être',
    imparfait: 'part',
    futureStem: 'partir',
    example: { fr: 'On part demain.', en: "We're leaving tomorrow." },
  },
  regularEr('rester', {
    english: 'to stay',
    auxiliary: 'être',
    example: { fr: 'Je reste trois nuits.', en: "I'm staying three nights." },
  }),
  {
    id: 'attendre',
    infinitive: 'attendre',
    english: 'to wait (for)',
    group: 'action',
    present: ['attends', 'attends', 'attend', 'attendons', 'attendez', 'attendent'],
    participle: 'attendu',
    auxiliary: 'avoir',
    imparfait: 'attend',
    futureStem: 'attendr',
    example: { fr: "J'attends ici.", en: "I'm waiting here." },
  },
  regularEr('travailler', {
    english: 'to work',
    example: { fr: 'Je travaille en informatique.', en: 'I work in IT.' },
  }),
  {
    id: 'mettre',
    infinitive: 'mettre',
    english: 'to put, to put on',
    group: 'action',
    present: ['mets', 'mets', 'met', 'mettons', 'mettez', 'mettent'],
    participle: 'mis',
    auxiliary: 'avoir',
    imparfait: 'mett',
    futureStem: 'mettr',
    example: { fr: 'Je mets ça où?', en: 'Where do I put that?' },
  },
  regularEr('aider', {
    english: 'to help',
    example: { fr: 'Je peux aider?', en: 'Can I help?' },
  }),
];

export function verbById(id: string): Verb | undefined {
  return verbs.find((verb) => verb.id === id);
}
