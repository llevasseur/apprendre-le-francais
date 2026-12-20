// Fails when two vocabulary words share an id, or a word's id does not start with its theme.
// Saved progress is keyed by these ids (ADR 0004), so a repeat would merge two words.
// Run with: node scripts/check-word-ids.ts
import { wordIdProblems, wordsOf, wordThemes } from '../src/data/words/index.ts';

const problems = wordIdProblems();

if (problems.length > 0) {
  for (const problem of problems) {
    console.error(problem);
  }
  process.exit(1);
}

const counts = Object.values(wordThemes).map((theme) => `${theme.theme} ${wordsOf(theme).length}`);
console.log(`Word ids are unique (${counts.join(', ')}).`);
