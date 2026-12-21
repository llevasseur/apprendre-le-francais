import { createFileRoute, Link } from '@tanstack/react-router';
import { CarryLink } from '../components/CarryLink.tsx';
import { verbs } from '../data/verbs.ts';
import { sections } from '../lib/sections.ts';

export const Route = createFileRoute('/')({ component: Home });

function Home() {
  return (
    <>
      <section className='intro'>
        <h1 lang='fr'>salut!</h1>
        <p>
          Quebec French for friends, verbs first. Learn the pronouns, flip through {verbs.length} verbs in five tenses,
          add the adverbs that say when, where and how, then pick up the words for Christmas with the family, for
          talking about work, and for a trip to a small town.
        </p>
      </section>
      <ul className='section-cards'>
        {sections.map((section) => (
          <li key={section.id}>
            <Link to={section.path} className='section-card'>
              <span className='section-card-fr' lang='fr'>
                {section.fr}
              </span>
              <span className='section-card-en'>{section.en}</span>
            </Link>
          </li>
        ))}
      </ul>
      <CarryLink />
    </>
  );
}
