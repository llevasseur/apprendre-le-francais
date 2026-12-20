/*
 * Travel in a small Quebec town.
 *
 * References: Usito (usito.usherbrooke.ca) for every word here, since none is a technical
 * term: gîte, déjeuner, dîner, souper, magasiner, dépanneur, casse-croûte, traversier and the
 * rest. Where everyday speech differs from Usito, the entry teaches the spoken form and its
 * note says so (ADR 0006).
 */
import type { ThemeWords } from './types.ts';

export const voyage: ThemeWords = {
  theme: 'voyage',
  intro:
    'A weekend in a village on the river: where you sleep, what you eat and when, the shops on the main street, and how to ask the way.',
  groups: [
    {
      id: 'hebergement',
      fr: 'À l’hôtel ou au gîte',
      en: 'At the hotel or the B&B',
      words: [
        {
          id: 'voyage-gite',
          fr: 'un gîte',
          en: 'a B&B',
          example: {
            fr: 'On a réservé un gîte à Kamouraska pour la fin de semaine.',
            en: 'We booked a B&B in Kamouraska for the weekend.',
          },
          note: 'Short for gîte touristique: a bed and breakfast, usually in the owners’ house.',
        },
        {
          id: 'voyage-fin-de-semaine',
          fr: 'la fin de semaine',
          en: 'the weekend',
          example: {
            fr: 'Qu’est-ce que vous faites en fin de semaine?',
            en: 'What are you doing this weekend?',
          },
          note: 'The Quebec word. France says le week-end.',
        },
        {
          id: 'voyage-chambre',
          fr: 'une chambre',
          en: 'a room',
          example: {
            fr: 'Avez-vous une chambre pour deux personnes ce soir?',
            en: 'Do you have a room for two tonight?',
          },
        },
        {
          id: 'voyage-reserver',
          fr: 'réserver',
          en: 'to book, to reserve',
          example: {
            fr: 'J’ai réservé au nom de Martin, pour deux nuits.',
            en: 'I booked under the name Martin, for two nights.',
          },
        },
        {
          id: 'voyage-arrivee',
          fr: 'l’arrivée',
          en: 'check-in, arrival',
          example: {
            fr: 'L’arrivée, c’est à partir de trois heures.',
            en: 'Check-in is from three o’clock.',
          },
          note: 'Hotels write arrivée and départ for check-in and check-out. Out loud, « le check-in » is common.',
        },
        {
          id: 'voyage-depart',
          fr: 'le départ',
          en: 'check-out, departure',
          example: {
            fr: 'Le départ est à onze heures, mais vous pouvez laisser vos bagages ici.',
            en: 'Check-out is at eleven, but you can leave your bags here.',
          },
        },
        {
          id: 'voyage-cle',
          fr: 'la clé',
          en: 'the key',
          example: {
            fr: 'Voici votre clé. La chambre est au bout du corridor.',
            en: 'Here’s your key. The room is at the end of the hall.',
          },
        },
        {
          id: 'voyage-dejeuner-inclus',
          fr: 'le déjeuner est inclus',
          en: 'breakfast is included',
          example: {
            fr: 'Le déjeuner est inclus, il est servi de sept heures et demie à dix heures.',
            en: 'Breakfast is included, it’s served from seven thirty to ten.',
          },
          note: 'Le déjeuner is breakfast in Quebec. In France breakfast is le petit-déjeuner.',
        },
        {
          id: 'voyage-stationnement',
          fr: 'le stationnement',
          en: 'parking, the parking lot',
          example: {
            fr: 'Est-ce que le stationnement est gratuit?',
            en: 'Is parking free?',
          },
          note: 'The Quebec word. France says le parking.',
        },
      ],
    },
    {
      id: 'restaurant',
      fr: 'Au restaurant',
      en: 'At the restaurant',
      note: 'Quebec names the meals déjeuner (breakfast), dîner (lunch) and souper (supper). France says petit-déjeuner, déjeuner and dîner, so the same word can mean two different meals.',
      words: [
        {
          id: 'voyage-table-pour-deux',
          fr: 'une table pour deux',
          en: 'a table for two',
          example: {
            fr: 'Bonsoir! Une table pour deux, s’il vous plaît.',
            en: 'Good evening! A table for two, please.',
          },
        },
        {
          id: 'voyage-menu',
          fr: 'le menu',
          en: 'the menu',
          example: {
            fr: 'Est-ce qu’on pourrait avoir le menu, s’il vous plaît?',
            en: 'Could we have the menu, please?',
          },
          note: 'Quebec calls the menu card le menu. In France you’d ask for la carte.',
        },
        {
          id: 'voyage-table-dhote',
          fr: 'la table d’hôte',
          en: 'the set meal',
          example: {
            fr: 'La table d’hôte du soir vient avec une soupe pis un dessert.',
            en: 'The evening set meal comes with a soup and a dessert.',
          },
          note: 'A fixed-price meal with a soup or starter, a main and a dessert, offered by most Quebec restaurants.',
        },
        {
          id: 'voyage-dejeuner',
          fr: 'le déjeuner',
          en: 'breakfast',
          example: {
            fr: 'On prend le déjeuner au casse-croûte du village?',
            en: 'Shall we have breakfast at the village snack bar?',
          },
          note: 'Breakfast in Quebec. In France le déjeuner is lunch.',
        },
        {
          id: 'voyage-diner',
          fr: 'le dîner',
          en: 'lunch',
          example: {
            fr: 'On s’arrête pour dîner à Rivière-du-Loup.',
            en: 'We’ll stop for lunch in Rivière-du-Loup.',
          },
          note: 'Lunch in Quebec, around noon. In France le dîner is the evening meal.',
        },
        {
          id: 'voyage-souper',
          fr: 'le souper',
          en: 'supper, dinner',
          example: {
            fr: 'On soupe à six heures, après ça on va voir le coucher de soleil.',
            en: 'We’ll have supper at six, then go and watch the sunset.',
          },
          note: 'The evening meal in Quebec, and a verb too: souper. France calls the meal le dîner.',
        },
        {
          id: 'voyage-poutine',
          fr: 'la poutine',
          en: 'poutine',
          example: {
            fr: 'Une grosse poutine pour partager, s’il vous plaît.',
            en: 'A large poutine to share, please.',
          },
          note: 'Fries, cheese curds and brown gravy. The curds are « du fromage en grains », or « en crottes » in speech.',
        },
        {
          id: 'voyage-addition',
          fr: 'l’addition',
          en: 'the bill, the check',
          example: {
            fr: 'On pourrait avoir l’addition, s’il vous plaît?',
            en: 'Could we have the bill, please?',
          },
          note: 'You’ll also hear « la facture ».',
        },
        {
          id: 'voyage-ensemble-ou-separe',
          fr: 'ensemble ou séparé?',
          en: 'together or separate?',
          example: {
            fr: 'Ensemble ou séparé? — Séparé, s’il vous plaît.',
            en: 'Together or separate? — Separate, please.',
          },
          note: 'Servers ask this when they bring the bill.',
        },
        {
          id: 'voyage-pourboire',
          fr: 'le pourboire',
          en: 'the tip',
          example: {
            fr: 'On laisse combien de pourboire, d’habitude? — Autour de quinze pour cent.',
            en: 'How much do people usually tip? — Around fifteen percent.',
          },
          note: 'Tipping 15 to 20 percent before tax is expected in Quebec restaurants. The card terminal asks for it.',
        },
      ],
    },
    {
      id: 'magasinage',
      fr: 'Le magasinage',
      en: 'Shopping',
      words: [
        {
          id: 'voyage-magasiner',
          fr: 'magasiner',
          en: 'to shop',
          example: {
            fr: 'On va magasiner sur la rue Principale cet après-midi.',
            en: 'We’re going shopping on Main Street this afternoon.',
          },
          note: 'The Quebec verb; shopping is le magasinage. France says faire du shopping.',
        },
        {
          id: 'voyage-depanneur',
          fr: 'le dépanneur',
          en: 'the corner store',
          example: {
            fr: 'Je fais un saut au dépanneur. As-tu besoin de quelque chose?',
            en: 'I’m popping over to the corner store. Do you need anything?',
          },
          note: 'Often « le dep ». Open late, it sells milk, snacks, lottery tickets, beer and wine.',
        },
        {
          id: 'voyage-epicerie',
          fr: 'l’épicerie',
          en: 'the grocery store',
          example: {
            fr: 'Faut faire l’épicerie avant que ça ferme.',
            en: 'We need to get groceries before it closes.',
          },
          note: '« Faire l’épicerie » is to do the grocery shopping. « Faut » is spoken for « il faut ».',
        },
        {
          id: 'voyage-cest-combien',
          fr: 'c’est combien?',
          en: 'how much is it?',
          example: {
            fr: 'C’est combien pour le pot de sirop d’érable?',
            en: 'How much is the jar of maple syrup?',
          },
        },
        {
          id: 'voyage-taxes',
          fr: 'les taxes',
          en: 'sales tax',
          example: {
            fr: 'C’est vingt dollars plus taxes.',
            en: 'It’s twenty dollars plus tax.',
          },
          note: 'Shelf prices leave out tax. The TPS (federal) and TVQ (Quebec) are added at the till.',
        },
        {
          id: 'voyage-caisse',
          fr: 'la caisse',
          en: 'the checkout, the till',
          example: {
            fr: 'Vous pouvez payer à la caisse en avant.',
            en: 'You can pay at the checkout at the front.',
          },
          note: 'Also short for la caisse populaire, the Desjardins credit union you find in nearly every Quebec town.',
        },
        {
          id: 'voyage-payer-par-carte',
          fr: 'payer par carte',
          en: 'to pay by card',
          example: {
            fr: 'Est-ce que je peux payer par carte? J’ai pas d’argent comptant.',
            en: 'Can I pay by card? I don’t have any cash.',
          },
          note: 'Cashiers ask « débit ou crédit? ». Cash is l’argent comptant, or just « du cash » in speech.',
        },
        {
          id: 'voyage-sac',
          fr: 'un sac',
          en: 'a bag',
          example: {
            fr: 'Avez-vous besoin d’un sac? — Non merci, j’ai le mien.',
            en: 'Do you need a bag? — No thanks, I have my own.',
          },
        },
      ],
    },
    {
      id: 'en-ville',
      fr: 'En ville',
      en: 'Around town',
      words: [
        {
          id: 'voyage-eglise',
          fr: 'l’église',
          en: 'the church',
          example: {
            fr: 'Le gîte est juste à côté de l’église.',
            en: 'The B&B is right next to the church.',
          },
          note: 'In a small town the church steeple is the landmark people give directions by.',
        },
        {
          id: 'voyage-rue-principale',
          fr: 'la rue Principale',
          en: 'Main Street',
          example: {
            fr: 'Tous les magasins sont sur la rue Principale.',
            en: 'All the shops are on Main Street.',
          },
          note: 'In many Quebec towns the main street is literally called rue Principale.',
        },
        {
          id: 'voyage-casse-croute',
          fr: 'le casse-croûte',
          en: 'the snack bar',
          example: {
            fr: 'Le casse-croûte au bord du fleuve fait la meilleure poutine de la région.',
            en: 'The snack bar by the river makes the best poutine in the area.',
          },
          note: 'A small roadside spot for fries, hot dogs and poutine. Many open only in summer.',
        },
        {
          id: 'voyage-station-service',
          fr: 'la station-service',
          en: 'the gas station',
          example: {
            fr: 'Faut mettre du gaz. Y a une station-service à la sortie du village.',
            en: 'We need gas. There’s a gas station on the way out of the village.',
          },
          note: 'In speech, gas is « le gaz » (l’essence in writing), and « y a » is « il y a ».',
        },
        {
          id: 'voyage-traversier',
          fr: 'le traversier',
          en: 'the ferry',
          example: {
            fr: 'Le dernier traversier part à six heures, faut pas le manquer.',
            en: 'The last ferry leaves at six, we can’t miss it.',
          },
          note: 'The Quebec word. France says le ferry or le bac.',
        },
        {
          id: 'voyage-ou-est',
          fr: 'où est…?',
          en: 'where is…?',
          example: {
            fr: 'Excusez-moi, où est le bureau de poste?',
            en: 'Excuse me, where is the post office?',
          },
        },
        {
          id: 'voyage-tout-droit',
          fr: 'tout droit',
          en: 'straight ahead',
          example: {
            fr: 'Continuez tout droit jusqu’aux lumières.',
            en: 'Keep going straight until the traffic lights.',
          },
          note: 'Quebecers call traffic lights les lumières. The written word is les feux.',
        },
        {
          id: 'voyage-a-gauche',
          fr: 'à gauche',
          en: 'left, on the left',
          example: {
            fr: 'Tournez à gauche après l’église.',
            en: 'Turn left after the church.',
          },
        },
        {
          id: 'voyage-a-droite',
          fr: 'à droite',
          en: 'right, on the right',
          example: {
            fr: 'Le dépanneur est à droite, en face de la caisse.',
            en: 'The corner store is on the right, across from the credit union.',
          },
        },
        {
          id: 'voyage-au-coin',
          fr: 'au coin de',
          en: 'at the corner of',
          example: {
            fr: 'Le casse-croûte est au coin de la rue Principale pis de la rue de l’Église.',
            en: 'The snack bar is at the corner of Main Street and Church Street.',
          },
        },
        {
          id: 'voyage-cest-pas-loin',
          fr: 'c’est pas loin',
          en: 'it’s not far',
          example: {
            fr: 'C’est pas loin, à peu près cinq minutes à pied.',
            en: 'It’s not far, about five minutes on foot.',
          },
          note: 'The spoken form of « ce n’est pas loin ». Quebec speech drops the ne.',
        },
      ],
    },
  ],
};
