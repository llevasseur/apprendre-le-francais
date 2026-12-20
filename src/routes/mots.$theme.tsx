import { createFileRoute, notFound } from '@tanstack/react-router';
import { KnownCount } from '../components/KnownToggle.tsx';
import { WordCard } from '../components/WordCard.tsx';
import { wordsOf, wordThemes } from '../data/words/index.ts';
import { isTheme, pageTitle, sectionById } from '../lib/sections.ts';
import wordsCss from '../styles/words.css?url';

const ISSUES_URL = 'https://github.com/llevasseur/apprendre-le-francais/issues';

export const Route = createFileRoute('/mots/$theme')({
  loader: ({ params }) => {
    if (!isTheme(params.theme)) {
      throw notFound();
    }
    return { theme: params.theme, section: sectionById(params.theme) };
  },
  head: ({ loaderData }) => ({
    meta: loaderData ? [{ title: pageTitle(loaderData.section.fr) }] : [],
    links: [{ rel: 'stylesheet', href: wordsCss }],
  }),
  component: Mots,
});

function Mots() {
  const { theme, section } = Route.useLoaderData();
  const words = wordThemes[theme];
  const wordIds = wordsOf(words).map((word) => word.id);
  return (
    <article className='words'>
      <header className='words-intro'>
        <h1 lang='fr'>{section.fr}</h1>
        <p className='words-intro-en'>{section.en}</p>
        <p>{words.intro}</p>
        <p>
          The examples are written the way people talk, so you’ll see <i lang='fr'>pis</i> for <i lang='fr'>et</i>, and
          the <i lang='fr'>ne</i> dropped from negatives.
        </p>
        <KnownCount kind='word' itemIds={wordIds} />
      </header>
      {words.groups.map((group) => (
        <section key={group.id} className='words-group' aria-labelledby={`${theme}-group-${group.id}`}>
          <div className='words-group-head'>
            <h2 id={`${theme}-group-${group.id}`} lang='fr'>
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
          Checked against Usito and the OQLF; not yet reviewed by a native speaker.{' '}
          <a href={ISSUES_URL}>Corrections welcome</a>.
        </p>
      </footer>
    </article>
  );
}
