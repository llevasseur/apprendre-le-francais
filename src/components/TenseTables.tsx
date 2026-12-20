import type { Verb } from '../data/verbs.ts';
import { tenses } from '../lib/conjugate.ts';
import { verbRows } from '../lib/verb-rows.ts';
import { NoForm } from './VerbCard.tsx';

type TenseTablesProps = { verb: Verb; pronoun?: number };

/** All five tenses of one verb as compact tables, shown beside the card over 960px. */
export function TenseTables({ verb, pronoun }: TenseTablesProps) {
  return (
    <section className='tense-tables' aria-label={`Every tense of ${verb.infinitive}`}>
      {tenses.map((tense) => (
        <table key={tense.id} className='tense-table' lang='fr'>
          <caption>{tense.name}</caption>
          <tbody>
            {verbRows(verb, tense.id).map((row, index) => (
              <tr
                key={row.pronoun}
                className={index === 3 ? 'tense-table-plural' : undefined}
                data-active={pronoun === index ? '' : undefined}>
                <th scope='row'>{row.label}</th>
                <td>{row.used ? row.form : <NoForm verb={verb.infinitive} />}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ))}
    </section>
  );
}
