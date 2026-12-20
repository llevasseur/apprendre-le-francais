import { type KeyboardEvent, type ReactNode, useRef } from 'react';
import type { Verb } from '../data/verbs.ts';
import { plain, type TenseId, tenses } from '../lib/conjugate.ts';
import { speak } from '../lib/speak.ts';
import { verbRows } from '../lib/verb-rows.ts';
import { useVerbSwipe } from '../lib/verb-swipe.ts';

type VerbCardProps = {
  verb: Verb;
  /** 1-based place of this verb in the flip-through order. */
  position: number;
  total: number;
  tense: TenseId;
  /** The pronoun row the learner is following, if any. */
  pronoun?: number;
  /** Decided after hydration; the speak buttons render only when true. */
  canSpeak: boolean;
  onTense: (tense: TenseId) => void;
  onPronoun: (index: number) => void;
  onFlip: (step: 1 | -1) => void;
  /** Slot at the end of the band for a per-verb mark keyed by `verb.id`, such as "je le sais". */
  mark?: ReactNode;
};

const PANEL_ID = 'verb-card-panel';

function tabId(tense: TenseId): string {
  return `verb-card-tab-${tense}`;
}

/** The sweater band: the one loud element on the page. */
export function VerbCard({
  verb,
  position,
  total,
  tense,
  pronoun,
  canSpeak,
  onTense,
  onPronoun,
  onFlip,
  mark,
}: VerbCardProps) {
  const swipe = useVerbSwipe(onFlip);
  const rows = verbRows(verb, tense);

  return (
    <article className='verb-card' aria-labelledby='verb-card-name' {...swipe}>
      <header className='verb-card-chandail'>
        <div className='verb-card-band'>
          <h2 id='verb-card-name' className='verb-card-name' lang='fr'>
            {verb.infinitive}
          </h2>
          <div className='verb-card-meta'>
            <span className='verb-card-count'>
              {position} / {total}
            </span>
            {mark}
          </div>
        </div>
        <p className='verb-card-gloss'>{verb.english}</p>
      </header>

      <TenseChips tense={tense} onTense={onTense} />

      <div id={PANEL_ID} role='tabpanel' aria-labelledby={tabId(tense)}>
        <table className='verb-card-table'>
          <tbody>
            {rows.map((row, index) => {
              const active = pronoun === index;
              return (
                <tr
                  key={row.pronoun}
                  className={index === 3 ? 'verb-card-plural' : undefined}
                  data-active={active ? '' : undefined}>
                  <th scope='row'>
                    <button
                      type='button'
                      className='verb-card-pronoun'
                      lang='fr'
                      aria-pressed={active}
                      title={active ? 'Stop following this pronoun' : 'Follow this pronoun across every verb'}
                      onClick={() => onPronoun(index)}>
                      {row.label}
                    </button>
                  </th>
                  <td lang='fr'>{row.form}</td>
                  {canSpeak ? (
                    <td className='verb-card-say'>
                      <VerbSpeakButton text={plain(row.phrase)} />
                    </td>
                  ) : null}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <footer className='verb-card-example'>
        <div>
          <p className='verb-card-example-fr' lang='fr'>
            {verb.example.fr}
          </p>
          <p className='verb-card-example-en'>{verb.example.en}</p>
        </div>
        {canSpeak ? <VerbSpeakButton text={plain(verb.example.fr)} /> : null}
      </footer>
    </article>
  );
}

function TenseChips({ tense, onTense }: { tense: TenseId; onTense: (tense: TenseId) => void }) {
  const chips = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: KeyboardEvent, index: number) {
    const last = tenses.length - 1;
    const next =
      event.key === 'ArrowRight'
        ? (index + 1) % tenses.length
        : event.key === 'ArrowLeft'
          ? (index + last) % tenses.length
          : event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? last
              : undefined;
    if (next === undefined) return;
    event.preventDefault();
    onTense(tenses[next].id);
    chips.current[next]?.focus();
  }

  return (
    <div className='verb-card-tenses' role='tablist' aria-label='Tense'>
      {tenses.map((item, index) => {
        const selected = item.id === tense;
        return (
          <button
            key={item.id}
            ref={(element) => {
              chips.current[index] = element;
            }}
            type='button'
            role='tab'
            id={tabId(item.id)}
            className='verb-card-chip'
            lang='fr'
            title={item.meaning}
            aria-selected={selected}
            aria-controls={PANEL_ID}
            tabIndex={selected ? 0 : -1}
            onClick={() => onTense(item.id)}
            onKeyDown={(event) => onKeyDown(event, index)}>
            {item.name}
          </button>
        );
      })}
    </div>
  );
}

function VerbSpeakButton({ text }: { text: string }) {
  return (
    <button type='button' className='verb-card-speak' aria-label={`Say “${text}”`} onClick={() => speak(text)}>
      <svg viewBox='0 0 24 24' width='22' height='22' aria-hidden='true' focusable='false'>
        <path d='M4 9v6h4l5 4V5L8 9H4z' fill='currentColor' />
        <path
          d='M16 8.5a4.5 4.5 0 0 1 0 7M18.5 6a8 8 0 0 1 0 12'
          fill='none'
          stroke='currentColor'
          strokeWidth='2'
          strokeLinecap='round'
        />
      </svg>
    </button>
  );
}
