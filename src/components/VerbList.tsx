import { Link } from '@tanstack/react-router';
import type { Verb } from '../data/verbs.ts';

const GROUP_LABELS: Record<Verb['group'], string> = {
  action: 'Actions',
  helper: 'Helpers',
  core: 'Core',
};

type Group = { group: Verb['group']; verbs: Verb[] };

/** Splits the ordered verbs into runs of the same group, keeping their order. */
function groupsOf(verbs: readonly Verb[]): Group[] {
  const groups: Group[] = [];
  for (const verb of verbs) {
    const current = groups.at(-1);
    if (current?.group === verb.group) current.verbs.push(verb);
    else groups.push({ group: verb.group, verbs: [verb] });
  }
  return groups;
}

type VerbListProps = { verbs: readonly Verb[]; current: Verb };

/** Every verb as a link, from 600px up. */
export function VerbList({ verbs, current }: VerbListProps) {
  return (
    <nav className='verb-list' aria-label='Verbs'>
      {groupsOf(verbs).map(({ group, verbs: members }) => (
        <section key={group} className='verb-list-group'>
          <h2 className='verb-list-heading'>{GROUP_LABELS[group]}</h2>
          <ul>
            {members.map((verb) => (
              <li key={verb.id}>
                <Link
                  to='/verbes'
                  search={(prev) => ({ ...prev, verb: verb.id })}
                  replace
                  resetScroll={false}
                  className='verb-list-link'
                  lang='fr'
                  aria-current={verb.id === current.id ? 'page' : undefined}>
                  {verb.infinitive}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </nav>
  );
}

type VerbPickerProps = VerbListProps & { onPick: (id: string) => void };

/** The compact picker that stands in for the list under 600px. */
export function VerbPicker({ verbs, current, onPick }: VerbPickerProps) {
  return (
    <label className='verb-picker'>
      <span className='verb-sr-only'>Verb</span>
      <select
        className='verb-picker-select'
        lang='fr'
        value={current.id}
        onChange={(event) => onPick(event.target.value)}>
        {groupsOf(verbs).map(({ group, verbs: members }) => (
          <optgroup key={group} label={GROUP_LABELS[group]}>
            {members.map((verb) => (
              <option key={verb.id} value={verb.id}>
                {verb.infinitive}
              </option>
            ))}
          </optgroup>
        ))}
      </select>
    </label>
  );
}
