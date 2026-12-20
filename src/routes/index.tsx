import { createFileRoute } from '@tanstack/react-router';
import { verbs } from '../data/verbs.ts';

export const Route = createFileRoute('/')({ component: Home });

// Placeholder until the verb card design is chosen. See docs/design/design-system.md.
function Home() {
  return (
    <main className='page'>
      <h1 lang='fr'>apprendre le français</h1>
      <p>
        Quebec French for friends, verbs first. The lessons are on their way: {verbs.length} verbs in five tenses, the
        pronouns, and the words to point with.
      </p>
    </main>
  );
}
