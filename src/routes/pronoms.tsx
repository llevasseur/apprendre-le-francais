import { createFileRoute } from '@tanstack/react-router';
import { KnownToggle } from '../components/KnownToggle.tsx';
import { SpeakButton } from '../components/SpeakButton.tsx';
import {
  glueWords,
  type PronounCard,
  pointingWords,
  pronounCards,
  questionWords,
  type Word,
} from '../data/pronouns.ts';
import { pageTitle, sectionById } from '../lib/sections.ts';
import pronounsCss from '../styles/pronouns.css?url';

const section = sectionById('pronoms');

export const Route = createFileRoute('/pronoms')({
  head: () => ({
    meta: [{ title: pageTitle(section.fr) }],
    links: [{ rel: 'stylesheet', href: pronounsCss }],
  }),
  component: Pronoms,
});

type Example = { fr: string; en: string };

function Pronoms() {
  return (
    <>
      <section className='pronoms-intro'>
        <h1 lang='fr'>{section.fr}</h1>
        <p>
          Say <i lang='fr'>tu</i> to family, friends and anyone your own age. Quebec reaches for it sooner than France
          does. Say <i lang='fr'>vous</i> to a stranger you want to be polite with, like hotel staff or an older
          neighbour, and to any group of two or more.
        </p>
      </section>

      <aside className='pronoms-on' aria-labelledby='pronoms-on-title'>
        <h2 id='pronoms-on-title'>
          <span lang='fr'>on</span>, not <span lang='fr'>nous</span>
        </h2>
        <p>
          In Quebec speech, <i lang='fr'>on</i> replaces <i lang='fr'>nous</i> almost everywhere. It takes the same verb
          form as <i lang='fr'>il</i> and <i lang='fr'>elle</i>.
        </p>
        <div className='pronoms-on-pair'>
          <ExampleLine example={{ fr: 'On va manger.', en: 'Spoken: we’re going to eat.' }} />
          <ExampleLine example={{ fr: 'Nous allons manger.', en: 'Written: the same sentence.' }} />
        </div>
      </aside>

      <section className='pronoms-section' aria-labelledby='pronoms-personnels'>
        <div className='pronoms-section-head'>
          <h2 id='pronoms-personnels' lang='fr'>
            Qui fait l’action
          </h2>
          <p>
            The nine subject pronouns, in conjugation order. The stressed form stands alone or after a word like{' '}
            <i lang='fr'>avec</i>: <i lang='fr'>Moi aussi. Avec toi.</i>
          </p>
        </div>
        <ol className='pronoun-grid'>
          {pronounCards.map((card) => (
            <PronounItem key={card.id} card={card} />
          ))}
        </ol>
      </section>

      <WordSection id='pronoms-pointer' fr='Pour pointer' en='Words to point with' words={pointingWords} />
      <WordSection id='pronoms-demander' fr='Pour demander' en='Question words' words={questionWords} />
      <WordSection id='pronoms-lier' fr='Pour lier' en='Little words that glue a sentence together' words={glueWords} />
    </>
  );
}

function PronounItem({ card }: { card: PronounCard }) {
  return (
    <li className='pronoun-card' id={`pronom-${card.id}`} data-quebec={card.id === 'on' ? '' : undefined}>
      <div className='pronoun-head'>
        <h3 className='pronoun-fr' lang='fr'>
          {card.fr}
        </h3>
        <SpeakButton text={card.fr} />
        <KnownToggle kind='pronoun' itemId={card.id} label={card.fr} />
      </div>
      <p className='pronoun-en'>{card.en}</p>
      <p className='pronoun-stressed'>
        <span className='pronoun-label'>Stressed form</span>
        <span className='pronoun-stressed-fr' lang='fr'>
          {card.stressed}
        </span>
        <SpeakButton text={card.stressed} />
      </p>
      <p className='pronoun-note'>{card.note}</p>
      <ExampleLine example={card.example} />
    </li>
  );
}

function WordSection({ id, fr, en, words }: { id: string; fr: string; en: string; words: readonly Word[] }) {
  return (
    <section className='pronoms-section' aria-labelledby={id}>
      <div className='pronoms-section-head'>
        <h2 id={id} lang='fr'>
          {fr}
        </h2>
        <p>{en}</p>
      </div>
      <ul className='word-list'>
        {words.map((word) => (
          <li key={word.fr} className='word-item'>
            <div className='word-head'>
              <span className='word-fr' lang='fr'>
                {word.fr}
              </span>
              <SpeakButton text={word.spoken ?? word.fr} label={word.fr} />
              <span className='word-en'>{word.en}</span>
            </div>
            <ExampleLine example={word.example} />
            {word.note ? <p className='word-note'>{word.note}</p> : null}
          </li>
        ))}
      </ul>
    </section>
  );
}

function ExampleLine({ example }: { example: Example }) {
  return (
    <div className='example'>
      <p className='example-fr'>
        <span lang='fr'>{example.fr}</span>
        <SpeakButton text={example.fr} />
      </p>
      <p className='example-en'>{example.en}</p>
    </div>
  );
}
