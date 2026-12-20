// A mark says a learner knows one verb, pronoun or word (ADR 0004). These checks run in the
// browser before a write and again in the server function, which trusts nothing it is sent.

export const markKinds = ['verb', 'pronoun', 'word'] as const;

export type MarkKind = (typeof markKinds)[number];

export type Mark = { kind: MarkKind; itemId: string };

/** 128 random bits as 32 lowercase hex characters. */
const LEARNER_ID = /^[0-9a-f]{32}$/;
const ITEM_ID = /^[a-z0-9-]{1,64}$/;

export function isLearnerId(value: unknown): value is string {
  return typeof value === 'string' && LEARNER_ID.test(value);
}

export function isMarkKind(value: unknown): value is MarkKind {
  return typeof value === 'string' && (markKinds as readonly string[]).includes(value);
}

export function isItemId(value: unknown): value is string {
  return typeof value === 'string' && ITEM_ID.test(value);
}

/** One string per mark, for a set of known items: `verb:etre`, `word:noel-sapin`. */
export function markKey(kind: MarkKind, itemId: string): string {
  return `${kind}:${itemId}`;
}

export function parseMarkKey(key: string): Mark | null {
  const [kind, itemId, ...rest] = key.split(':');
  if (rest.length > 0 || !isMarkKind(kind) || !isItemId(itemId)) return null;
  return { kind, itemId };
}
