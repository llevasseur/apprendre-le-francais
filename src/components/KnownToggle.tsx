import type { MarkKind } from '../lib/marks.ts';
import { toggleMark, useKnown, useKnownCount } from '../lib/progress.ts';

type KnownToggleProps = {
  kind: MarkKind;
  itemId: string;
  /** The item's French, so a screen reader hears which "je le sais" this is. */
  label: string;
  /** `band` sits on the blue verb-card band. */
  tone?: 'band';
};

/** Marks one verb, pronoun or word as known. Saved in the browser, then synced (ADR 0004). */
export function KnownToggle({ kind, itemId, label, tone }: KnownToggleProps) {
  const known = useKnown(kind, itemId);
  return (
    <button
      type='button'
      className='known-toggle'
      data-tone={tone}
      aria-pressed={known}
      onClick={() => toggleMark(kind, itemId)}>
      <svg viewBox='0 0 24 24' width='18' height='18' aria-hidden='true' focusable='false'>
        <path
          d='M5 12.5l4.5 4.5L19 7.5'
          fill='none'
          stroke='currentColor'
          strokeWidth='3'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
      </svg>
      <span lang='fr'>je le sais</span>
      <span className='sr-only' lang='fr'>
        {` : ${label}`}
      </span>
    </button>
  );
}

/** "7 / 29 je le sais" for a page's items. */
export function KnownCount({ kind, itemIds }: { kind: MarkKind; itemIds: readonly string[] }) {
  const count = useKnownCount(kind, itemIds);
  return (
    <p className='known-count' data-some={count > 0 ? '' : undefined}>
      <span className='known-count-number'>
        {count} / {itemIds.length}
      </span>{' '}
      <span lang='fr'>je le sais</span>
    </p>
  );
}
