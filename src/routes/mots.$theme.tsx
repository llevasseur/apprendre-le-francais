import { createFileRoute, notFound } from '@tanstack/react-router';
import { isTheme, pageTitle, sectionById } from '../lib/sections.ts';

export const Route = createFileRoute('/mots/$theme')({
  loader: ({ params }) => {
    if (!isTheme(params.theme)) {
      throw notFound();
    }
    return { section: sectionById(params.theme) };
  },
  head: ({ loaderData }) => ({ meta: loaderData ? [{ title: pageTitle(loaderData.section.fr) }] : [] }),
  component: Mots,
});

function Mots() {
  const { section } = Route.useLoaderData();
  return (
    <section className='stub'>
      <h1 lang='fr'>{section.fr}</h1>
      <p>Words and phrases for {section.en.toLowerCase()} are coming here next.</p>
    </section>
  );
}
