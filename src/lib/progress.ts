import { useHydrated } from '@tanstack/react-router';
import { Store, useSelector } from '@tanstack/react-store';
import { loadProgress, saveMark } from '../server/progress.ts';
import { isLearnerId, type MarkKind, markKey, parseMarkKey } from './marks.ts';

// Progress marks (ADR 0004). A mark applies here at once and is written to localStorage,
// then synced to Neon in the background. The stored marks arrive in an effect. A lazy route
// can hydrate after that effect has run, so every hook below returns the empty, server-side
// answer until its own component has hydrated.

type ProgressState = {
  /** False until localStorage has been read. */
  hydrated: boolean;
  /** Created on the first mark, or adopted from a carry link. */
  learnerId: string | null;
  /** Mark keys from `markKey`. */
  known: ReadonlySet<string>;
};

type Stored = { learnerId: string | null; known: string[] };

const STORAGE_KEY = 'apprendre-le-francais:progress';

export const progressStore = new Store<ProgressState>({ hydrated: false, learnerId: null, known: new Set<string>() });

function readStorage(): Stored {
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? 'null');
    if (typeof parsed !== 'object' || parsed === null) return { learnerId: null, known: [] };
    const { learnerId, known } = parsed as Partial<Stored>;
    return {
      learnerId: isLearnerId(learnerId) ? learnerId : null,
      known: Array.isArray(known) ? known.filter((key) => typeof key === 'string' && parseMarkKey(key)) : [],
    };
  } catch {
    return { learnerId: null, known: [] };
  }
}

function writeStorage(): void {
  const { learnerId, known } = progressStore.state;
  const stored: Stored = { learnerId, known: [...known] };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
  } catch {
    // Private mode or a full quota: the marks still hold for this visit.
  }
}

function newLearnerId(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
}

/** Sends one mark to the server. A failure is silent: the local mark stands. */
async function pushMark(learnerId: string, key: string, known: boolean): Promise<void> {
  const mark = parseMarkKey(key);
  if (!mark) return;
  try {
    await saveMark({ data: { learnerId, kind: mark.kind, itemId: mark.itemId, known } });
  } catch {
    // Offline or rejected; the next load pushes it again.
  }
}

/**
 * Pulls the learner's marks from the server and keeps the union of both sides. Marks only
 * this browser has, such as ones made while offline, are pushed up.
 */
async function syncWithServer(): Promise<void> {
  const { learnerId } = progressStore.state;
  if (!learnerId) return;
  let result: Awaited<ReturnType<typeof loadProgress>>;
  try {
    result = await loadProgress({ data: { learnerId } });
  } catch {
    return;
  }
  if (!result.ok || progressStore.state.learnerId !== learnerId) return;
  const remote = new Set(result.marks.map((mark) => markKey(mark.kind, mark.itemId)));
  progressStore.setState((prev) => ({ ...prev, known: new Set([...prev.known, ...remote]) }));
  writeStorage();
  for (const key of progressStore.state.known) {
    if (!remote.has(key)) void pushMark(learnerId, key, true);
  }
}

/**
 * Reads localStorage on the first call, adopts `carriedId` from a carry link when given, then
 * syncs with the server. Call it from an effect.
 */
export function startProgress(carriedId?: string): void {
  if (!progressStore.state.hydrated) {
    const stored = readStorage();
    progressStore.setState(() => ({ hydrated: true, learnerId: stored.learnerId, known: new Set(stored.known) }));
  }
  if (isLearnerId(carriedId) && carriedId !== progressStore.state.learnerId) {
    progressStore.setState((prev) => ({ ...prev, learnerId: carriedId }));
    writeStorage();
  }
  void syncWithServer();
}

export function toggleMark(kind: MarkKind, itemId: string): void {
  const key = markKey(kind, itemId);
  const learnerId = progressStore.state.learnerId ?? newLearnerId();
  const known = !progressStore.state.known.has(key);
  progressStore.setState((prev) => {
    const next = new Set(prev.known);
    if (known) next.add(key);
    else next.delete(key);
    return { ...prev, learnerId, known: next };
  });
  writeStorage();
  void pushMark(learnerId, key, known);
}

export function useKnown(kind: MarkKind, itemId: string): boolean {
  const hydrated = useHydrated();
  const known = useSelector(progressStore, (state) => state.known.has(markKey(kind, itemId)));
  return hydrated && known;
}

/** How many of `itemIds` the learner has marked. */
export function useKnownCount(kind: MarkKind, itemIds: readonly string[]): number {
  const hydrated = useHydrated();
  const count = useSelector(
    progressStore,
    (state) => itemIds.filter((id) => state.known.has(markKey(kind, id))).length,
  );
  return hydrated ? count : 0;
}

export function useLearnerId(): string | null {
  const hydrated = useHydrated();
  const learnerId = useSelector(progressStore, (state) => state.learnerId);
  return hydrated ? learnerId : null;
}
