/*
 * Adverbs: the words that say when, where, how, how much, and yes or no.
 *
 * References: Usito (usito.usherbrooke.ca) for every word here, and for the familiar Quebec
 * ones (asteure, tantôt, pantoute, en masse, certain) its usage labels. Where everyday speech
 * differs from Usito, the entry teaches the spoken form and its note says so (ADR 0006).
 * Ici, là, aussi and encore are on /pronoms already, so they are not repeated here.
 */
import type { ThemeWords } from './types.ts';

export const adverbes: ThemeWords = {
  theme: 'adverbes',
  intro:
    'An adverb tells you when, where, how or how much something happens. It never changes form: no feminine, no plural, no conjugation. Learn one and you can use it everywhere.',
  groups: [
    {
      id: 'quand',
      fr: 'Quand?',
      en: 'When',
      words: [
        {
          id: 'adverbes-asteure',
          fr: 'asteure',
          en: 'now',
          example: { fr: 'On part asteure, sinon on va être en retard.', en: 'We’re leaving now, or we’ll be late.' },
          note: 'Familiar Quebec speech, from à cette heure. Written, and to a stranger: maintenant.',
        },
        {
          id: 'adverbes-tantot',
          fr: 'tantôt',
          en: 'earlier today, later today',
          example: { fr: 'Je t’ai appelé tantôt, t’as pas répondu.', en: 'I called you earlier, you didn’t answer.' },
          note: 'In Quebec it means a little while ago or in a little while, the same day. The verb’s tense tells you which. À tantôt! is “see you later.”',
        },
        {
          id: 'adverbes-tout-de-suite',
          fr: 'tout de suite',
          en: 'right away',
          example: { fr: 'J’arrive tout de suite.', en: 'I’ll be right there.' },
        },
        {
          id: 'adverbes-deja',
          fr: 'déjà',
          en: 'already',
          example: { fr: 'T’as déjà mangé?', en: 'Have you already eaten?' },
        },
        {
          id: 'adverbes-bientot',
          fr: 'bientôt',
          en: 'soon',
          example: { fr: 'Le souper va être prêt bientôt.', en: 'Supper will be ready soon.' },
        },
        {
          id: 'adverbes-souvent',
          fr: 'souvent',
          en: 'often',
          example: { fr: 'On va souvent au chalet l’été.', en: 'We often go to the cottage in summer.' },
        },
        {
          id: 'adverbes-toujours',
          fr: 'toujours',
          en: 'always, still',
          example: { fr: 'Il fait toujours froid en janvier.', en: 'It’s always cold in January.' },
          note: 'Also “still”: Tu travailles toujours là? means “Do you still work there?”',
        },
        {
          id: 'adverbes-jamais',
          fr: 'jamais',
          en: 'never',
          example: { fr: 'J’ai jamais vu autant de neige.', en: 'I’ve never seen so much snow.' },
          note: 'In speech the ne drops, as here. Written: Je n’ai jamais vu…',
        },
        {
          id: 'adverbes-de-bonne-heure',
          fr: 'de bonne heure',
          en: 'early',
          example: { fr: 'Demain, on se lève de bonne heure.', en: 'Tomorrow we’re getting up early.' },
          note: 'The everyday Quebec way to say it. Tôt means the same.',
        },
        {
          id: 'adverbes-tard',
          fr: 'tard',
          en: 'late',
          example: { fr: 'Il est tard, je vais me coucher.', en: 'It’s late, I’m going to bed.' },
        },
      ],
    },
    {
      id: 'ou',
      fr: 'Où?',
      en: 'Where',
      words: [
        {
          id: 'adverbes-la-bas',
          fr: 'là-bas',
          en: 'over there',
          example: { fr: 'Le dépanneur est là-bas, au coin.', en: 'The corner store is over there, on the corner.' },
        },
        {
          id: 'adverbes-partout',
          fr: 'partout',
          en: 'everywhere',
          example: { fr: 'J’ai cherché mes clés partout.', en: 'I looked everywhere for my keys.' },
        },
        {
          id: 'adverbes-dehors',
          fr: 'dehors',
          en: 'outside',
          example: { fr: 'Les enfants jouent dehors.', en: 'The kids are playing outside.' },
        },
        {
          id: 'adverbes-en-haut',
          fr: 'en haut',
          en: 'up there, upstairs',
          example: { fr: 'Ta chambre est en haut.', en: 'Your room is upstairs.' },
        },
        {
          id: 'adverbes-en-bas',
          fr: 'en bas',
          en: 'down there, downstairs',
          example: { fr: 'Les bottes, c’est en bas.', en: 'The boots are downstairs.' },
        },
        {
          id: 'adverbes-loin',
          fr: 'loin',
          en: 'far',
          example: { fr: 'C’est-tu loin d’ici?', en: 'Is it far from here?' },
          note: 'Spoken Quebec French asks a yes-or-no question by adding -tu after the verb: C’est-tu loin?',
        },
        {
          id: 'adverbes-proche',
          fr: 'proche',
          en: 'close, nearby',
          example: { fr: 'L’épicerie est proche, on y va à pied.', en: 'The grocery store is close, we’ll walk.' },
        },
      ],
    },
    {
      id: 'comment',
      fr: 'Comment?',
      en: 'How',
      words: [
        {
          id: 'adverbes-bien',
          fr: 'bien',
          en: 'well',
          example: { fr: 'T’as bien dormi?', en: 'Did you sleep well?' },
          note: 'It sits between avoir and the participle: J’ai bien dormi.',
        },
        {
          id: 'adverbes-mal',
          fr: 'mal',
          en: 'badly',
          example: { fr: 'J’ai mal compris, peux-tu répéter?', en: 'I misunderstood, can you say it again?' },
        },
        {
          id: 'adverbes-vite',
          fr: 'vite',
          en: 'fast, quickly',
          example: { fr: 'Parle pas trop vite, s’il te plaît.', en: 'Don’t talk too fast, please.' },
        },
        {
          id: 'adverbes-lentement',
          fr: 'lentement',
          en: 'slowly',
          example: { fr: 'Pouvez-vous parler plus lentement?', en: 'Could you speak more slowly?' },
          note: 'Lente, the feminine of lent, plus -ment. Most adverbs ending in -ment are made this way.',
        },
        {
          id: 'adverbes-tranquillement',
          fr: 'tranquillement',
          en: 'calmly, gently, slowly',
          example: { fr: 'Vas-y tranquillement, la route est glacée.', en: 'Take it easy, the road is icy.' },
          note: 'Tranquillement pas vite is a Quebec saying: slowly but surely.',
        },
        {
          id: 'adverbes-ensemble',
          fr: 'ensemble',
          en: 'together',
          example: { fr: 'On soupe ensemble ce soir?', en: 'Shall we have supper together tonight?' },
        },
      ],
    },
    {
      id: 'combien',
      fr: 'Combien?',
      en: 'How much',
      note: 'These sit right before the word they measure: trop chaud, vraiment bon.',
      words: [
        {
          id: 'adverbes-beaucoup',
          fr: 'beaucoup',
          en: 'a lot, very much',
          example: { fr: 'Merci beaucoup!', en: 'Thanks a lot!' },
          note: 'Before a noun it takes de: beaucoup de neige.',
        },
        {
          id: 'adverbes-un-peu',
          fr: 'un peu',
          en: 'a little',
          example: { fr: 'Je parle un peu français.', en: 'I speak a little French.' },
        },
        {
          id: 'adverbes-trop',
          fr: 'trop',
          en: 'too, too much',
          example: { fr: 'C’est trop chaud, attends un peu.', en: 'It’s too hot, wait a bit.' },
        },
        {
          id: 'adverbes-assez',
          fr: 'assez',
          en: 'enough',
          example: { fr: 'J’ai assez mangé, merci.', en: 'I’ve eaten enough, thanks.' },
        },
        {
          id: 'adverbes-vraiment',
          fr: 'vraiment',
          en: 'really',
          example: { fr: 'La tourtière est vraiment bonne.', en: 'The meat pie is really good.' },
        },
        {
          id: 'adverbes-tellement',
          fr: 'tellement',
          en: 'so, so much',
          example: { fr: 'Il fait tellement froid!', en: 'It’s so cold!' },
        },
        {
          id: 'adverbes-pas-mal',
          fr: 'pas mal',
          en: 'pretty, quite',
          example: { fr: 'C’est pas mal bon, ton gâteau.', en: 'Your cake is pretty good.' },
          note: 'Very common in Quebec. Before a noun it means “quite a lot”: pas mal de monde.',
        },
        {
          id: 'adverbes-en-masse',
          fr: 'en masse',
          en: 'plenty, loads',
          example: { fr: 'Inquiète-toi pas, on a du temps en masse.', en: 'Don’t worry, we have loads of time.' },
          note: 'Familiar Quebec speech. It goes after the noun.',
        },
      ],
    },
    {
      id: 'oui-non',
      fr: 'Oui ou non?',
      en: 'Yes, no and maybe',
      words: [
        {
          id: 'adverbes-peut-etre',
          fr: 'peut-être',
          en: 'maybe',
          example: { fr: 'Peut-être demain, on verra.', en: 'Maybe tomorrow, we’ll see.' },
        },
        {
          id: 'adverbes-surement',
          fr: 'sûrement',
          en: 'surely, probably',
          example: { fr: 'Il va sûrement neiger cette nuit.', en: 'It’ll probably snow tonight.' },
        },
        {
          id: 'adverbes-certain',
          fr: 'certain',
          en: 'for sure, of course',
          example: {
            fr: 'Tu viens au réveillon? — Certain!',
            en: 'Are you coming to the Christmas Eve party? Of course!',
          },
          note: 'Familiar Quebec speech, said alone as an answer. Written: bien sûr.',
        },
        {
          id: 'adverbes-pantoute',
          fr: 'pantoute',
          en: 'not at all',
          example: { fr: 'J’ai pas faim pantoute.', en: 'I’m not hungry at all.' },
          note: 'Familiar Quebec speech, after pas. Written: pas du tout.',
        },
        {
          id: 'adverbes-non-plus',
          fr: 'non plus',
          en: 'either, neither',
          example: { fr: 'J’aime pas ça. — Moi non plus.', en: 'I don’t like that. Me neither.' },
          note: 'The negative of aussi: moi aussi, moi non plus.',
        },
      ],
    },
  ],
};
