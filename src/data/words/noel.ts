/*
 * Christmas with the family.
 *
 * References: Usito (usito.usherbrooke.ca) for every word here, since none is a technical
 * term. Where everyday speech differs from Usito, the entry teaches the spoken form and its
 * note says so (ADR 0006).
 */
import type { ThemeWords } from './types.ts';

export const noel: ThemeWords = {
  theme: 'noel',
  intro:
    'The words for the réveillon with your partner’s family: the wishes, the food, the gifts, who everyone is, and whether to say tu or vous to them.',
  groups: [
    {
      id: 'voeux',
      fr: 'Les vœux',
      en: 'Wishes',
      words: [
        {
          id: 'noel-joyeux-noel',
          fr: 'joyeux Noël',
          en: 'merry Christmas',
          example: {
            fr: 'Joyeux Noël, tout le monde! Entrez, il fait frette dehors.',
            en: 'Merry Christmas, everyone! Come in, it’s freezing outside.',
          },
        },
        {
          id: 'noel-bonne-annee',
          fr: 'bonne année',
          en: 'happy New Year',
          example: {
            fr: 'Bonne année, grand-maman! Pis la santé surtout!',
            en: 'Happy New Year, Grandma! And good health above all!',
          },
          note: 'Said from New Year’s Day until well into January. People often add « pis la santé » (and good health).',
        },
        {
          id: 'noel-bonne-et-heureuse-annee',
          fr: 'bonne et heureuse année',
          en: 'a happy and prosperous New Year',
          example: {
            fr: 'Bonne et heureuse année à vous deux!',
            en: 'A happy New Year to you both!',
          },
          note: 'The fuller, traditional wish. You’ll hear it most from older relatives.',
        },
        {
          id: 'noel-veille-de-noel',
          fr: 'la veille de Noël',
          en: 'Christmas Eve',
          example: {
            fr: 'La veille de Noël, on arrive chez mes beaux-parents vers six heures.',
            en: 'On Christmas Eve, we get to my in-laws’ around six.',
          },
        },
        {
          id: 'noel-jour-de-lan',
          fr: 'le jour de l’An',
          en: 'New Year’s Day',
          example: {
            fr: 'Cette année, le souper du jour de l’An est chez mon oncle.',
            en: 'This year, New Year’s Day supper is at my uncle’s.',
          },
          note: 'Quebec families gather on New Year’s Day as much as at Christmas.',
        },
      ],
    },
    {
      id: 'table',
      fr: 'Le réveillon et la table',
      en: 'The feast and the table',
      words: [
        {
          id: 'noel-reveillon',
          fr: 'le réveillon',
          en: 'the Christmas Eve feast',
          example: {
            fr: 'Chez nous, le réveillon commence vers minuit pis finit aux petites heures.',
            en: 'At our place, the réveillon starts around midnight and ends in the small hours.',
          },
          note: 'The big late-night meal on Christmas Eve or New Year’s Eve. The verb is réveillonner.',
        },
        {
          id: 'noel-souper',
          fr: 'le souper',
          en: 'supper, the evening meal',
          example: {
            fr: 'Le souper est à six heures, arrivez pas trop tard!',
            en: 'Supper’s at six, don’t come too late!',
          },
          note: 'In Quebec the evening meal is le souper. In France it is le dîner.',
        },
        {
          id: 'noel-tourtiere',
          fr: 'la tourtière',
          en: 'meat pie',
          example: {
            fr: 'Ma belle-mère fait la meilleure tourtière au monde.',
            en: 'My mother-in-law makes the best tourtière in the world.',
          },
          note: 'A spiced ground-pork pie, the centre of the holiday table. In the Saguenay–Lac-Saint-Jean region, tourtière means a deep pie of cubed meat and potatoes.',
        },
        {
          id: 'noel-ragout-de-pattes',
          fr: 'le ragoût de pattes',
          en: 'pork hock stew',
          example: {
            fr: 'Mon grand-père prend toujours deux assiettes de ragoût de pattes.',
            en: 'My grandfather always has two plates of pork hock stew.',
          },
          note: 'Often made with meatballs too: le ragoût de boulettes.',
        },
        {
          id: 'noel-dinde',
          fr: 'la dinde',
          en: 'the turkey',
          example: {
            fr: 'La dinde est au four depuis à matin.',
            en: 'The turkey has been in the oven since this morning.',
          },
          note: '« À matin » is how Quebecers say « ce matin » (this morning).',
        },
        {
          id: 'noel-atocas',
          fr: 'les atocas',
          en: 'cranberries',
          example: {
            fr: 'Peux-tu me passer la sauce aux atocas?',
            en: 'Can you pass me the cranberry sauce?',
          },
          note: 'The Quebec word. Canneberge is the standard name, and the one on packaging.',
        },
        {
          id: 'noel-buche',
          fr: 'la bûche de Noël',
          en: 'the Yule log cake',
          example: {
            fr: 'Qui veut un morceau de bûche?',
            en: 'Who wants a piece of Yule log?',
          },
        },
        {
          id: 'noel-cest-delicieux',
          fr: 'c’est délicieux',
          en: 'it’s delicious',
          example: {
            fr: 'C’est délicieux, votre tourtière! Je peux avoir la recette?',
            en: 'Your tourtière is delicious! Could I have the recipe?',
          },
          note: 'At the table you’ll also hear « c’est donc ben bon! » (it’s so good!).',
        },
        {
          id: 'noel-je-suis-plein',
          fr: 'je suis plein',
          feminine: 'je suis pleine',
          en: 'I’m full',
          example: {
            fr: 'Non merci, je suis pleine. J’ai trop mangé de dinde.',
            en: 'No thanks, I’m full. I ate too much turkey.',
          },
          note: 'The usual way to say it in Quebec. In France, « pleine » is said of a pregnant animal, so people there say « j’ai trop mangé ».',
        },
        {
          id: 'noel-encore-un-peu',
          fr: 'encore un peu',
          en: 'a little more',
          example: {
            fr: 'Encore un peu de tourtière? — Juste un petit morceau, merci!',
            en: 'A little more tourtière? — Just a small piece, thanks!',
          },
        },
        {
          id: 'noel-en-reprendre',
          fr: 'en reprendre',
          en: 'to have seconds',
          example: {
            fr: 'C’est tellement bon, je vais en reprendre.',
            en: 'It’s so good, I’m going to have seconds.',
          },
        },
        {
          id: 'noel-sante',
          fr: 'santé',
          en: 'cheers',
          example: {
            fr: 'Santé, tout le monde, pis joyeux Noël!',
            en: 'Cheers, everyone, and merry Christmas!',
          },
          note: 'The usual toast. « À la vôtre! » is more formal.',
        },
      ],
    },
    {
      id: 'cadeaux',
      fr: 'Les cadeaux et l’hiver',
      en: 'Gifts and winter',
      words: [
        {
          id: 'noel-cadeau',
          fr: 'un cadeau',
          en: 'a gift, a present',
          example: {
            fr: 'On ouvre les cadeaux après le réveillon.',
            en: 'We open the presents after the réveillon.',
          },
          note: 'The plural is cadeaux.',
        },
        {
          id: 'noel-bas-de-noel',
          fr: 'le bas de Noël',
          en: 'the Christmas stocking',
          example: {
            fr: 'Le père Noël met toujours une orange au fond de mon bas de Noël.',
            en: 'Santa always puts an orange at the bottom of my stocking.',
          },
          note: 'Quebec says bas for socks and stockings. In France, socks are des chaussettes.',
        },
        {
          id: 'noel-sapin',
          fr: 'le sapin de Noël',
          en: 'the Christmas tree',
          example: {
            fr: 'On est allés couper notre sapin dans le bois chez mon oncle.',
            en: 'We went to cut our tree in the woods at my uncle’s.',
          },
        },
        {
          id: 'noel-pere-noel',
          fr: 'le père Noël',
          en: 'Santa Claus',
          example: {
            fr: 'Les enfants, le père Noël passe juste si vous dormez!',
            en: 'Kids, Santa only comes if you’re asleep!',
          },
        },
        {
          id: 'noel-tuque',
          fr: 'une tuque',
          en: 'a toque, a knit winter hat',
          example: {
            fr: 'Mets ta tuque, on va jouer dehors.',
            en: 'Put your toque on, we’re going to play outside.',
          },
          note: 'The Quebec word. In France it is un bonnet.',
        },
        {
          id: 'noel-mitaines',
          fr: 'des mitaines',
          en: 'mittens',
          example: {
            fr: 'J’ai perdu une de mes mitaines dans la neige.',
            en: 'I lost one of my mittens in the snow.',
          },
          note: 'In Quebec, mitaines are mittens and gloves with fingers are des gants. In France, mittens are des moufles.',
        },
        {
          id: 'noel-neige',
          fr: 'la neige',
          en: 'snow',
          example: {
            fr: 'Il a neigé toute la nuit, on va avoir un Noël blanc.',
            en: 'It snowed all night, we’re going to have a white Christmas.',
          },
        },
      ],
    },
    {
      id: 'famille',
      fr: 'La famille',
      en: 'Family',
      words: [
        {
          id: 'noel-beau-pere',
          fr: 'le beau-père',
          en: 'father-in-law; stepfather',
          example: {
            fr: 'Mon beau-père raconte la même histoire chaque Noël.',
            en: 'My father-in-law tells the same story every Christmas.',
          },
        },
        {
          id: 'noel-belle-mere',
          fr: 'la belle-mère',
          en: 'mother-in-law; stepmother',
          example: {
            fr: 'Ma belle-mère veut toujours qu’on reparte avec des restes.',
            en: 'My mother-in-law always wants us to leave with leftovers.',
          },
        },
        {
          id: 'noel-beau-frere',
          fr: 'le beau-frère',
          en: 'brother-in-law',
          example: {
            fr: 'Mon beau-frère pis moi, on s’occupe de la vaisselle.',
            en: 'My brother-in-law and I take care of the dishes.',
          },
        },
        {
          id: 'noel-belle-soeur',
          fr: 'la belle-sœur',
          en: 'sister-in-law',
          example: {
            fr: 'Ma belle-sœur arrive de Québec avec les enfants.',
            en: 'My sister-in-law is coming from Quebec City with the kids.',
          },
        },
        {
          id: 'noel-cousin',
          fr: 'un cousin',
          feminine: 'une cousine',
          en: 'a cousin',
          example: {
            fr: 'Mes cousins pis mes cousines jouent au hockey dans la rue.',
            en: 'My cousins are playing hockey in the street.',
          },
        },
        {
          id: 'noel-oncle-tante',
          fr: 'mon oncle, ma tante',
          en: 'my uncle, my aunt',
          example: {
            fr: 'Mononcle Gilles a encore apporté sa guitare.',
            en: 'Uncle Gilles brought his guitar again.',
          },
          note: 'In speech, « mononcle » and « matante » run together as one word, used before a first name.',
        },
        {
          id: 'noel-grands-parents',
          fr: 'grand-papa, grand-maman',
          en: 'grandpa, grandma',
          example: {
            fr: 'Grand-maman, est-ce qu’on peut ouvrir un cadeau tout de suite?',
            en: 'Grandma, can we open a present right now?',
          },
          note: 'The usual Quebec words. France more often says papi and mamie.',
        },
        {
          id: 'noel-blonde',
          fr: 'ma blonde',
          en: 'my girlfriend',
          example: {
            fr: 'Je vous présente ma blonde, Julie.',
            en: 'Let me introduce my girlfriend, Julie.',
          },
          note: 'Quebec for a girlfriend or female partner, whatever her hair colour.',
        },
        {
          id: 'noel-chum',
          fr: 'mon chum',
          en: 'my boyfriend; my buddy',
          example: {
            fr: 'Mon chum conduit au retour, il boit pas ce soir.',
            en: 'My boyfriend is driving home, he isn’t drinking tonight.',
          },
          note: '« Mon chum » is a boyfriend or male partner. « Un chum » can also be just a buddy. Context tells which.',
        },
      ],
    },
    {
      id: 'tu-ou-vous',
      fr: 'Tu ou vous?',
      en: 'Tu or vous with the in-laws',
      note: 'Quebec says tu far more readily than France. Most families say tu to everyone, in-laws included. Say vous to an older in-law you’re meeting for the first time, and switch when they invite you or when your partner does.',
      words: [
        {
          id: 'noel-enchante',
          fr: 'enchanté',
          feminine: 'enchantée',
          en: 'nice to meet you',
          example: {
            fr: 'Enchantée! Moi, c’est Sarah.',
            en: 'Nice to meet you! I’m Sarah.',
          },
        },
        {
          id: 'noel-vouvoyer',
          fr: 'vouvoyer',
          en: 'to say vous to someone',
          example: {
            fr: 'Au début, je vouvoyais mes beaux-parents. Astheure, on se tutoie.',
            en: 'At first I said vous to my in-laws. Now we say tu to each other.',
          },
          note: '« Astheure » is spoken Quebec for « maintenant » (now).',
        },
        {
          id: 'noel-tutoyer',
          fr: 'tutoyer',
          en: 'to say tu to someone',
          example: {
            fr: 'Tu peux me tutoyer, voyons, on est de la famille!',
            en: 'You can say tu to me, come on, we’re family!',
          },
        },
        {
          id: 'noel-on-se-tutoie',
          fr: 'on peut se tutoyer?',
          en: 'can we say tu?',
          example: {
            fr: 'Madame Tremblay, on peut se tutoyer? — Ben oui, appelle-moi Louise!',
            en: 'Mrs. Tremblay, can we say tu? — Of course, call me Louise!',
          },
        },
        {
          id: 'noel-merci-recevoir',
          fr: 'merci de nous recevoir',
          en: 'thanks for having us',
          example: {
            fr: 'Merci de nous recevoir, c’est vraiment gentil.',
            en: 'Thanks for having us, it’s really kind.',
          },
        },
      ],
    },
  ],
};
