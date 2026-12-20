import { createFileRoute } from '@tanstack/react-router';
import { pageTitle, sectionById } from '../lib/sections.ts';

const section = sectionById('pronoms');

export const Route = createFileRoute('/pronoms')({
  head: () => ({ meta: [{ title: pageTitle(section.fr) }] }),
  component: Pronoms,
});

function Pronoms() {
  return (
    <section className='stub'>
      <h1 lang='fr'>{section.fr}</h1>
      <p>The subject pronouns, and how Quebec French says them out loud, are coming here next.</p>
    </section>
  );
}
