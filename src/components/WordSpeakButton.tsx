import { useSyncExternalStore } from 'react';
import { canSpeak, speak } from '../lib/speak.ts';

function subscribe(): () => void {
  return () => undefined;
}

// The server and the first client render agree on false, so hydration matches. React then
// re-renders with the browser's real answer and the button appears where speech exists.
function useCanSpeak(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => canSpeak,
    () => false,
  );
}

type WordSpeakButtonProps = {
  /** The French to read aloud. */
  text: string;
  size?: 'word' | 'example';
};

export function WordSpeakButton({ text, size = 'word' }: WordSpeakButtonProps) {
  const available = useCanSpeak();
  if (!available) {
    return null;
  }
  return (
    <button
      type='button'
      className={`word-speak word-speak-${size}`}
      aria-label={`Listen: ${text}`}
      title='Listen'
      onClick={() => speak(text)}>
      <svg viewBox='0 0 24 24' aria-hidden='true' focusable='false'>
        <path d='M4 9h4l5-4v14l-5-4H4z' fill='currentColor' />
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
