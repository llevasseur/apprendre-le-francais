// Prints every generated form, all verbs in flip-through order, all five tenses, so a reviewer
// can read them against standard conjugation tables. Run: pnpm verbs:print
import { tenses } from '../src/lib/conjugate.ts';
import { orderedVerbs } from '../src/lib/verb-order.ts';
import { verbRows } from '../src/lib/verb-rows.ts';

const width = Math.max(...tenses.map((tense) => tense.name.length));
const verbs = orderedVerbs();

for (const [index, verb] of verbs.entries()) {
  console.log(
    `\n${index + 1}/${verbs.length}  ${verb.infinitive}  (${verb.english}; ${verb.group}, ${verb.auxiliary})`,
  );
  for (const tense of tenses) {
    const phrases = verbRows(verb, tense.id)
      .filter((row) => row.used)
      .map((row) => row.phrase);
    console.log(`  ${tense.name.padEnd(width)}  ${phrases.join(' · ')}`);
  }
  console.log(`  ${'Example'.padEnd(width)}  ${verb.example.fr} (${verb.example.en})`);
}
