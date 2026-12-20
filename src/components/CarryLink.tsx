import { useState } from 'react';
import { useLearnerId } from '../lib/progress.ts';

/** The carry link for another device, once the learner has an id. */
export function CarryLink() {
  const learnerId = useLearnerId();
  const [copied, setCopied] = useState(false);

  // The id only exists after hydration, so `window` is safe below.
  if (!learnerId) return null;
  const href = `${window.location.origin}/?learner=${learnerId}`;

  async function copy() {
    try {
      await navigator.clipboard.writeText(href);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section className='carry' aria-labelledby='carry-title'>
      <h2 id='carry-title' lang='fr'>
        Sur un autre appareil
      </h2>
      <p>Open this link on your phone or another computer to bring your marks with you.</p>
      <div className='carry-row'>
        <input
          className='carry-link'
          type='text'
          readOnly
          value={href}
          aria-label='Carry link'
          onFocus={(event) => event.currentTarget.select()}
        />
        <button type='button' className='button' onClick={copy}>
          <span lang='fr'>{copied ? 'Copié' : 'Copier'}</span>
        </button>
      </div>
      <p className='carry-warning'>Anyone with this link can see and change these marks, so keep it to yourself.</p>
      <p className='sr-only' role='status'>
        {copied ? 'Link copied.' : ''}
      </p>
    </section>
  );
}
