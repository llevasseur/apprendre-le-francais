import { useHotkeys } from '@tanstack/react-hotkeys';
import { createFileRoute, Link } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { HelperMap } from '../components/HelperMap.tsx';
import { KnownCount, KnownToggle } from '../components/KnownToggle.tsx';
import { TenseTables } from '../components/TenseTables.tsx';
import { VerbCard } from '../components/VerbCard.tsx';
import { VerbList, VerbPicker } from '../components/VerbList.tsx';
import { type TenseId, tenses } from '../lib/conjugate.ts';
import { pageTitle, sectionById } from '../lib/sections.ts';
import { canSpeak } from '../lib/speak.ts';
import { orderedVerbs } from '../lib/verb-order.ts';
import { type VerbSearch, validateVerbSearch } from '../lib/verb-search.ts';
import verbsCss from '../styles/verbs.css?url';

const section = sectionById('verbes');

/** Number keys 1 to 5 pick the tenses in chip order. */
const TENSE_KEYS = ['1', '2', '3', '4', '5'] as const;

const VERB_IDS = orderedVerbs().map((verb) => verb.id);

export const Route = createFileRoute('/verbes')({
  validateSearch: validateVerbSearch,
  head: () => ({
    meta: [{ title: pageTitle(section.fr) }],
    links: [{ rel: 'stylesheet', href: verbsCss }],
  }),
  component: Verbes,
});

function Verbes() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const verbs = orderedVerbs();
  const index = Math.max(
    0,
    verbs.findIndex((verb) => verb.id === search.verb),
  );
  const verb = verbs[index];
  const tense = search.tense ?? 'present';
  const previous = verbs[(index - 1 + verbs.length) % verbs.length];
  const next = verbs[(index + 1) % verbs.length];

  // speechSynthesis exists only in the browser, so decide after hydration.
  const [speechReady, setSpeechReady] = useState(false);
  useEffect(() => setSpeechReady(canSpeak), []);

  function update(change: VerbSearch) {
    navigate({ search: (prev) => ({ ...prev, ...change }), replace: true, resetScroll: false });
  }
  const flip = (step: 1 | -1) => update({ verb: step === 1 ? next.id : previous.id });
  const pickTense = (id: TenseId) => update({ tense: id });
  const togglePronoun = (row: number) => update({ pronoun: search.pronoun === row ? undefined : row });

  useHotkeys([
    { hotkey: 'ArrowLeft', callback: () => flip(-1) },
    { hotkey: 'ArrowRight', callback: () => flip(1) },
    ...TENSE_KEYS.map((key, position) => ({ hotkey: key, callback: () => pickTense(tenses[position].id) })),
  ]);

  return (
    <div className='verbes'>
      <header className='verbes-head'>
        <h1 lang='fr'>{section.fr}</h1>
        <p className='verbes-hint'>
          Tap a pronoun to follow it from verb to verb.
          <span className='verbes-keys'> Keys: ← → flip, 1–5 pick a tense.</span>
        </p>
        <KnownCount kind='verb' itemIds={VERB_IDS} />
      </header>

      <VerbList verbs={verbs} current={verb} />

      <div className='verbes-main'>
        <nav className='verbes-flip' aria-label='Flip through verbs'>
          <Link
            to='/verbes'
            search={(prev) => ({ ...prev, verb: previous.id })}
            replace
            resetScroll={false}
            className='verbes-flip-link'
            aria-label={`Previous verb: ${previous.infinitive}`}>
            <span aria-hidden='true'>←</span>
            <span className='verbes-flip-name' lang='fr'>
              {previous.infinitive}
            </span>
          </Link>
          <VerbPicker verbs={verbs} current={verb} onPick={(id) => update({ verb: id })} />
          <Link
            to='/verbes'
            search={(prev) => ({ ...prev, verb: next.id })}
            replace
            resetScroll={false}
            className='verbes-flip-link'
            aria-label={`Next verb: ${next.infinitive}`}>
            <span className='verbes-flip-name' lang='fr'>
              {next.infinitive}
            </span>
            <span aria-hidden='true'>→</span>
          </Link>
        </nav>

        <VerbCard
          verb={verb}
          position={index + 1}
          total={verbs.length}
          tense={tense}
          pronoun={search.pronoun}
          canSpeak={speechReady}
          onTense={pickTense}
          onPronoun={togglePronoun}
          onFlip={flip}
          mark={<KnownToggle kind='verb' itemId={verb.id} label={verb.infinitive} tone='band' />}
        />
      </div>

      <TenseTables verb={verb} pronoun={search.pronoun} />

      <HelperMap />
    </div>
  );
}
