import { createFileRoute } from '@tanstack/react-router';
import { pageTitle, sectionById } from '../lib/sections.ts';

const section = sectionById('verbes');

export const Route = createFileRoute('/verbes')({
  head: () => ({ meta: [{ title: pageTitle(section.fr) }] }),
  component: Verbes,
});

function Verbes() {
  return (
    <section className='stub'>
      <h1 lang='fr'>{section.fr}</h1>
      <p>Verb cards to flip through, five tenses each, are coming here next.</p>
    </section>
  );
}
