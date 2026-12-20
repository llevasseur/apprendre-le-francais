import { Link } from '@tanstack/react-router';
import { englishHelpers } from '../data/english-helpers.ts';

/** Every English helper verb beside the French card or tense that does its job. */
export function HelperMap() {
  return (
    <section className='helper-map' aria-labelledby='helper-map-title'>
      <h2 id='helper-map-title' className='helper-map-title'>
        English helpers in French
      </h2>
      <p className='helper-map-hint'>
        Some are verbs of their own. Others are a tense: a tense link keeps the verb you are on.
      </p>
      <ul className='helper-map-list'>
        {englishHelpers.map((helper) => (
          <li key={helper.english} className='helper-map-item'>
            <p className='helper-map-english'>{helper.english}</p>
            <p className='helper-map-targets'>
              {helper.targets.map((target) => (
                <Link
                  key={target.label}
                  to='/verbes'
                  search={(prev) => ({
                    ...prev,
                    ...(target.verb ? { verb: target.verb } : {}),
                    ...(target.tense ? { tense: target.tense } : {}),
                  })}
                  replace
                  className='helper-map-link'
                  lang='fr'>
                  {target.label}
                </Link>
              ))}
            </p>
            {helper.note ? <p className='helper-map-note'>{helper.note}</p> : null}
            <p className='helper-map-example'>
              <span lang='fr'>{helper.example.fr}</span> <span className='helper-map-en'>{helper.example.en}</span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
