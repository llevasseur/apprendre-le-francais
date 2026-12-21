import { createFileRoute } from '@tanstack/react-router';
import { KnownCount } from '../components/KnownToggle.tsx';
import { SpeakButton } from '../components/SpeakButton.tsx';
import { WordCard } from '../components/WordCard.tsx';
import { adverbes } from '../data/words/adverbes.ts';
import { wordsOf } from '../data/words/index.ts';
import type { Example } from '../data/words/types.ts';
import { pageTitle, sectionById } from '../lib/sections.ts';
import wordsCss from '../styles/words.css?url';

const ISSUES_URL = 'https://github.com/llevasseur/apprendre-le-francais/issues';

const section = sectionById('adverbes');

export const Route = createFileRoute('/adverbes')({
  head: () => ({
    meta: [{ title: pageTitle(section.fr) }],
    links: [{ rel: 'stylesheet', href: wordsCss }],
  }),
  component: Adverbes,
});

type Rule = { id: string; title: string; text: string; example: Example };

const rules: readonly Rule[] = [
  {
    id: 'apres-le-verbe',
    title: 'After the verb',
    text: 'In a one-word tense the adverb comes right after the conjugated verb, never between the subject and the verb as in English.',
    example: { fr: 'Je mange souvent au resto.', en: 'I often eat at restaurants.' },
  },
  {
    id: 'avant-le-participe',
    title: 'Before the participle',
    text: 'In the passé composé, a short adverb like bien, déjà, jamais or trop goes between avoir or être and the participle.',
    example: { fr: 'On a déjà mangé.', en: 'We already ate.' },
  },
  {
    id: 'en-ment',
    title: 'Made with -ment',
    text: 'Many adverbs are an adjective’s feminine plus -ment, like -ly in English. An adjective that ends in a vowel keeps its masculine form.',
    example: { fr: 'lent, lente, lentement. Vrai, vraiment.', en: 'slow, slowly. True, truly.' },
  },
];

function Adverbes() {
  const wordIds = wordsOf(adverbes).map((word) => word.id);
  return (
    <article className='words'>
      <header className='words-intro'>
        <h1 lang='fr'>{section.fr}</h1>
        <p className='words-intro-en'>{section.en}</p>
        <p>{adverbes.intro}</p>
        <p>
          The examples are written the way people talk, so you’ll see the <i lang='fr'>ne</i> dropped from negatives and{' '}
          <i lang='fr'>t’as</i> for <i lang='fr'>tu as</i>.
        </p>
        <KnownCount kind='word' itemIds={wordIds} />
      </header>
      <section className='words-group' aria-labelledby='adverbes-place'>
        <div className='words-group-head'>
          <h2 id='adverbes-place' lang='fr'>
            Où on les met
          </h2>
          <p className='words-group-en'>Where they go in a sentence</p>
        </div>
        <ul className='words-list'>
          {rules.map((rule) => (
            <li key={rule.id} className='word'>
              <p className='word-fr'>{rule.title}</p>
              <p className='word-note'>{rule.text}</p>
              <div className='word-example'>
                <div className='word-line'>
                  <p className='word-example-fr' lang='fr'>
                    {rule.example.fr}
                  </p>
                  <SpeakButton text={rule.example.fr} variant='quiet' />
                </div>
                <p className='word-example-en'>{rule.example.en}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
      {adverbes.groups.map((group) => (
        <section key={group.id} className='words-group' aria-labelledby={`adverbes-group-${group.id}`}>
          <div className='words-group-head'>
            <h2 id={`adverbes-group-${group.id}`} lang='fr'>
              {group.fr}
            </h2>
            <p className='words-group-en'>{group.en}</p>
            {group.note ? <p className='words-group-note'>{group.note}</p> : null}
          </div>
          <ul className='words-list'>
            {group.words.map((word) => (
              <WordCard key={word.id} word={word} />
            ))}
          </ul>
        </section>
      ))}
      <footer>
        <p className='words-notice'>
          Checked against Usito; not yet reviewed by a native speaker. <a href={ISSUES_URL}>Corrections welcome</a>.
        </p>
      </footer>
    </article>
  );
}
