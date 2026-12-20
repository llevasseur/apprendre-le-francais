import type { Word } from '../data/words/types.ts';
import { KnownToggle } from './KnownToggle.tsx';
import { SpeakButton } from './SpeakButton.tsx';

export function wordLabel(word: Word): string {
  return word.feminine ? `${word.fr}, ${word.feminine}` : word.fr;
}

export function WordCard({ word }: { word: Word }) {
  const label = wordLabel(word);
  return (
    <li className='word' id={word.id}>
      <div className='word-line'>
        <p className='word-fr' lang='fr'>
          {label}
        </p>
        <SpeakButton text={label} />
      </div>
      <p className='word-en'>{word.en}</p>
      {word.note ? <p className='word-note'>{word.note}</p> : null}
      <div className='word-example'>
        <div className='word-line'>
          <p className='word-example-fr' lang='fr'>
            {word.example.fr}
          </p>
          <SpeakButton text={word.example.fr} variant='quiet' />
        </div>
        <p className='word-example-en'>{word.example.en}</p>
      </div>
      <KnownToggle kind='word' itemId={word.id} label={label} />
    </li>
  );
}
