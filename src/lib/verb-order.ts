import { type Verb, verbs } from '../data/verbs.ts';

/** Action verbs work in every form, so a learner starts with them. */
const GROUP_ORDER: readonly Verb['group'][] = ['action', 'helper', 'core'];

const ordered: readonly Verb[] = GROUP_ORDER.flatMap((group) => verbs.filter((verb) => verb.group === group));

/** Every verb in flip-through order: action, then helper, then core, each in data order. */
export function orderedVerbs(): readonly Verb[] {
  return ordered;
}
