/*
 * Describing yourself and your work.
 *
 * References: the OQLF Grand dictionnaire terminologique (GDT) and Banque de dépannage
 * linguistique (BDL), both at vitrinelinguistique.oqlf.gouv.qc.ca, for work and technical
 * terms such as ingénieur logiciel, apprentissage automatique, bogue, revue de code and
 * infonuagique. Usito (usito.usherbrooke.ca) for everyday words such as courriel, dîner and
 * le fun. Where Montreal offices say the English word, the note says so (ADR 0006).
 */
import type { ThemeWords } from './types.ts';

export const travail: ThemeWords = {
  theme: 'travail',
  intro:
    'Saying who you are, where you’re from and what you do, for the in-laws, a new team or a neighbour. Work terms are the OQLF’s, with the English you’ll actually hear in a Montreal office.',
  groups: [
    {
      id: 'se-presenter',
      fr: 'Se présenter',
      en: 'Introducing yourself',
      words: [
        {
          id: 'travail-je-mappelle',
          fr: 'je m’appelle…',
          en: 'my name is…',
          example: {
            fr: 'Bonjour! Je m’appelle Alex, je travaille avec Sophie.',
            en: 'Hi! My name is Alex, I work with Sophie.',
          },
          note: 'In conversation, « moi, c’est Alex » is just as common.',
        },
        {
          id: 'travail-je-viens-de',
          fr: 'je viens de…',
          en: 'I’m from…',
          example: {
            fr: 'Je viens de Vancouver, mais j’habite à Montréal depuis deux ans.',
            en: 'I’m from Vancouver, but I’ve lived in Montreal for two years.',
          },
        },
        {
          id: 'travail-jhabite-a',
          fr: 'j’habite à…',
          en: 'I live in…',
          example: {
            fr: 'J’habite à Québec, dans le quartier Limoilou.',
            en: 'I live in Quebec City, in the Limoilou neighbourhood.',
          },
          note: 'À before a city (à Montréal). Au before most masculine places (au Québec, au Canada). En before feminine ones (en Ontario, en Colombie-Britannique).',
        },
        {
          id: 'travail-dans-la-vie',
          fr: 'qu’est-ce que tu fais dans la vie?',
          en: 'what do you do for a living?',
          example: {
            fr: 'Pis toi, qu’est-ce que tu fais dans la vie?',
            en: 'And you, what do you do for a living?',
          },
          note: '« Dans la vie » makes the question about your job.',
        },
        {
          id: 'travail-je-travaille-chez',
          fr: 'je travaille chez…',
          en: 'I work at… (a company)',
          example: {
            fr: 'Je travaille chez Boréal Logiciels, une petite boîte du Mile-End.',
            en: 'I work at Boréal Logiciels, a small company in the Mile End.',
          },
          note: 'Chez before a company’s name; « dans » before a kind of workplace (dans une banque). « Une boîte » is the everyday word for a company.',
        },
        {
          id: 'travail-depuis',
          fr: 'depuis',
          en: 'for, since (a time)',
          example: {
            fr: 'Je travaille là depuis trois ans.',
            en: 'I’ve been working there for three years.',
          },
          note: 'French keeps the present tense with depuis for something still going on, where English says “I’ve been”.',
        },
      ],
    },
    {
      id: 'metier',
      fr: 'Le métier',
      en: 'The job',
      words: [
        {
          id: 'travail-ingenieur-logiciel',
          fr: 'ingénieur logiciel',
          feminine: 'ingénieure logiciel',
          en: 'software engineer',
          example: {
            fr: 'Elle est ingénieure logiciel dans une entreprise de jeux vidéo.',
            en: 'She’s a software engineer at a video game company.',
          },
          note: 'In Quebec, ingénieur is a title reserved by law for members of the Ordre des ingénieurs du Québec. Many people in software say développeur or développeuse instead.',
        },
        {
          id: 'travail-ingenieur-ia',
          fr: 'ingénieur en intelligence artificielle',
          feminine: 'ingénieure en intelligence artificielle',
          en: 'AI engineer',
          example: {
            fr: 'Mon frère est ingénieur en intelligence artificielle dans un labo à Montréal.',
            en: 'My brother is an AI engineer at a lab in Montreal.',
          },
          note: 'AI is l’IA in French, said « i-a ». At work people just say « je travaille en IA ».',
        },
        {
          id: 'travail-developpeur',
          fr: 'développeur',
          feminine: 'développeuse',
          en: 'developer',
          example: {
            fr: 'Je suis développeuse web depuis cinq ans.',
            en: 'I’ve been a web developer for five years.',
          },
          note: 'No article before a job after être: « je suis développeuse », not « je suis une développeuse ».',
        },
        {
          id: 'travail-programmer',
          fr: 'programmer',
          en: 'to program, to code',
          example: {
            fr: 'J’aime programmer le soir, quand c’est tranquille.',
            en: 'I like coding in the evening, when it’s quiet.',
          },
          note: 'You’ll also hear « coder ».',
        },
        {
          id: 'travail-code',
          fr: 'le code',
          en: 'the code',
          example: {
            fr: 'Le code est prêt, il reste juste les tests.',
            en: 'The code is ready, there are just the tests left.',
          },
        },
        {
          id: 'travail-logiciel',
          fr: 'un logiciel',
          en: 'a piece of software',
          example: {
            fr: 'On développe un logiciel de gestion pour les cliniques.',
            en: 'We build management software for clinics.',
          },
          note: 'Countable in French: un logiciel, des logiciels.',
        },
        {
          id: 'travail-application',
          fr: 'une application',
          en: 'an app',
          example: {
            fr: 'Notre application a cent mille utilisateurs.',
            en: 'Our app has a hundred thousand users.',
          },
          note: 'Short form: une appli. Many Quebecers just say « une app ».',
        },
        {
          id: 'travail-apprentissage-automatique',
          fr: 'l’apprentissage automatique',
          en: 'machine learning',
          example: {
            fr: 'Je travaille en apprentissage automatique, surtout sur des modèles de langue.',
            en: 'I work in machine learning, mostly on language models.',
          },
          note: 'The OQLF term. In Montreal offices most people say « machine learning » or « le ML ».',
        },
        {
          id: 'travail-modele',
          fr: 'un modèle',
          en: 'a model',
          example: {
            fr: 'On entraîne un nouveau modèle cette semaine.',
            en: 'We’re training a new model this week.',
          },
          note: 'To train a model is entraîner un modèle.',
        },
        {
          id: 'travail-donnees',
          fr: 'les données',
          en: 'data',
          example: {
            fr: 'Les données sont pas encore propres, ça va prendre une semaine.',
            en: 'The data isn’t clean yet, it’ll take a week.',
          },
          note: 'Always plural in French: les données sont prêtes.',
        },
        {
          id: 'travail-bogue',
          fr: 'un bogue',
          en: 'a bug',
          example: {
            fr: 'J’ai trouvé le bogue, c’était une faute de frappe.',
            en: 'I found the bug, it was a typo.',
          },
          note: 'The OQLF term, and widely said in Quebec. You’ll hear « un bug » too.',
        },
      ],
    },
    {
      id: 'equipe',
      fr: 'L’équipe et le bureau',
      en: 'The team and the office',
      words: [
        {
          id: 'travail-equipe',
          fr: 'une équipe',
          en: 'a team',
          example: {
            fr: 'On est une équipe de six, entre Montréal pis Toronto.',
            en: 'We’re a team of six, split between Montreal and Toronto.',
          },
        },
        {
          id: 'travail-collegue',
          fr: 'un collègue',
          feminine: 'une collègue',
          en: 'a coworker',
          example: {
            fr: 'Mes collègues sont vraiment le fun.',
            en: 'My coworkers are really fun.',
          },
          note: '« Le fun » is everyday Quebec for fun: c’est le fun, il est le fun.',
        },
        {
          id: 'travail-patron',
          fr: 'le patron',
          feminine: 'la patronne',
          en: 'the boss',
          example: {
            fr: 'Ma patronne est vraiment compréhensive.',
            en: 'My boss is really understanding.',
          },
          note: 'Casual speech also says « le boss ».',
        },
        {
          id: 'travail-gestionnaire',
          fr: 'un gestionnaire',
          feminine: 'une gestionnaire',
          en: 'a manager',
          example: {
            fr: 'Mon gestionnaire m’a demandé de présenter le projet.',
            en: 'My manager asked me to present the project.',
          },
          note: 'The usual title in Quebec. « Manager » is heard too.',
        },
        {
          id: 'travail-teletravail',
          fr: 'en télétravail',
          en: 'working remotely',
          example: {
            fr: 'Je suis en télétravail trois jours par semaine.',
            en: 'I work from home three days a week.',
          },
          note: 'Also « travailler de la maison ».',
        },
        {
          id: 'travail-bureau',
          fr: 'au bureau',
          en: 'at the office',
          example: {
            fr: 'Je vais au bureau le mardi pis le jeudi.',
            en: 'I go into the office on Tuesdays and Thursdays.',
          },
        },
        {
          id: 'travail-reunion',
          fr: 'une réunion',
          en: 'a meeting',
          example: {
            fr: 'J’ai une réunion à dix heures, on se parle après?',
            en: 'I have a meeting at ten, talk after?',
          },
          note: 'In Montreal tech you’ll hear « un meeting » and « un call » just as often.',
        },
        {
          id: 'travail-courriel',
          fr: 'un courriel',
          en: 'an email',
          example: {
            fr: 'Je t’envoie un courriel avec le lien.',
            en: 'I’ll send you an email with the link.',
          },
          note: 'The Quebec word. In France people say un mail or un e-mail.',
        },
        {
          id: 'travail-echeance',
          fr: 'une échéance',
          en: 'a deadline',
          example: {
            fr: 'L’échéance est vendredi, ça va être serré.',
            en: 'The deadline is Friday, it’s going to be tight.',
          },
          note: 'Many people just say « la deadline ».',
        },
        {
          id: 'travail-conge',
          fr: 'un congé',
          en: 'time off, a day off',
          example: {
            fr: 'Je suis en congé entre Noël pis le jour de l’An.',
            en: 'I’m off between Christmas and New Year’s Day.',
          },
        },
      ],
    },
    {
      id: 'franglais',
      fr: 'Le franglais du bureau',
      en: 'Office English in Montreal',
      note: 'Montreal tech offices mix both languages. In the same sentence people say meeting, call, deadline, bug, merger, pusher and déployer. The OQLF terms below are what you’ll read in job ads and documents; the note gives what you’ll hear in the hallway.',
      words: [
        {
          id: 'travail-revue-de-code',
          fr: 'une revue de code',
          en: 'a code review',
          example: {
            fr: 'Peux-tu faire la revue de code de ma branche avant le dîner?',
            en: 'Can you review my branch before lunch?',
          },
          note: 'Out loud, often « une review » or « une PR ». Dîner is lunch in Quebec.',
        },
        {
          id: 'travail-deployer',
          fr: 'déployer',
          en: 'to deploy',
          example: {
            fr: 'On déploie la nouvelle version ce soir.',
            en: 'We’re deploying the new version tonight.',
          },
          note: 'Production is « la production », shortened to « la prod » in speech.',
        },
        {
          id: 'travail-infonuagique',
          fr: 'l’infonuagique',
          en: 'cloud computing',
          example: {
            fr: 'Elle est spécialiste en infonuagique chez une banque.',
            en: 'She’s a cloud computing specialist at a bank.',
          },
          note: 'The OQLF term, coined in Quebec. Day to day, everyone says « le cloud ».',
        },
      ],
    },
    {
      id: 'en-une-phrase',
      fr: 'En quelques phrases',
      en: 'A full introduction',
      note: 'Each line and its example run together as a short introduction.',
      words: [
        {
          id: 'travail-phrase-nom',
          fr: 'Je m’appelle Sam pis je viens de Calgary.',
          en: 'My name is Sam and I’m from Calgary.',
          example: {
            fr: 'J’habite à Montréal depuis deux ans, dans Rosemont.',
            en: 'I’ve lived in Montreal for two years, in Rosemont.',
          },
        },
        {
          id: 'travail-phrase-metier',
          fr: 'Je suis développeur dans une petite entreprise du Vieux-Montréal.',
          en: 'I’m a developer at a small company in Old Montreal.',
          example: {
            fr: 'On fait une application pour les cliniques vétérinaires.',
            en: 'We make an app for veterinary clinics.',
          },
        },
        {
          id: 'travail-phrase-ia',
          fr: 'Je travaille en intelligence artificielle, surtout sur des modèles de langue.',
          en: 'I work in AI, mostly on language models.',
          example: {
            fr: 'C’est un domaine qui bouge vite, j’apprends quelque chose de nouveau chaque semaine.',
            en: 'It’s a fast-moving field, I learn something new every week.',
          },
        },
        {
          id: 'travail-phrase-teletravail',
          fr: 'Je suis en télétravail la plupart du temps, mais je vais au bureau le jeudi.',
          en: 'I work from home most of the time, but I go into the office on Thursdays.',
          example: {
            fr: 'Ça me permet de voir l’équipe pis de dîner avec mes collègues.',
            en: 'That lets me see the team and have lunch with my coworkers.',
          },
        },
        {
          id: 'travail-phrase-francais',
          fr: 'J’apprends le français pour parler avec ma belle-famille.',
          en: 'I’m learning French to talk with my in-laws.',
          example: {
            fr: 'Soyez patients avec moi, je fais encore des fautes!',
            en: 'Be patient with me, I still make mistakes!',
          },
        },
      ],
    },
  ],
};
