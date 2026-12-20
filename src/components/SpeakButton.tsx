import { useEffect, useState } from 'react';
import { canSpeak, speak } from '../lib/speak.ts';

type SpeakButtonProps = {
  /** The French to read aloud. */
  text: string;
  /** What the button names for a screen reader, when it differs from `text`. */
  label?: string;
  /** `quiet` drops the border, for a button inside a table row or under a word. */
  variant?: 'quiet';
};

/** Reads French aloud. Renders nothing where the browser has no speech synthesis. */
export function SpeakButton({ text, label = text, variant }: SpeakButtonProps) {
  // canSpeak is always false on the server, so decide after hydration to keep the markup identical.
  const [available, setAvailable] = useState(false);
  useEffect(() => {
    setAvailable(canSpeak);
  }, []);

  if (!available) return null;

  const name = `Écouter « ${label} »`;
  return (
    <button
      type='button'
      className='speak-button'
      data-variant={variant}
      lang='fr'
      aria-label={name}
      title={name}
      onClick={() => speak(text)}>
      <svg viewBox='0 0 24 24' width='20' height='20' aria-hidden='true' focusable='false'>
        <path d='M4 9v6h4l5 4V5L8 9H4z' fill='currentColor' />
        <path
          d='M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12'
          fill='none'
          stroke='currentColor'
          strokeWidth='2'
          strokeLinecap='round'
        />
      </svg>
    </button>
  );
}
