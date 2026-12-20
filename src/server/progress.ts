import { env } from 'cloudflare:workers';
import { createServerFn } from '@tanstack/react-start';
import { and, eq } from 'drizzle-orm';
import { createDb, type Db } from '../db/client.ts';
import { learners, progress } from '../db/schema.ts';
import { isItemId, isLearnerId, isMarkKind, type Mark, type MarkKind } from '../lib/marks.ts';

/** No database configured, or the call to it failed. The browser keeps its own copy either way. */
export type Offline = { ok: false; reason: 'offline' };

export type LoadProgressResult = { ok: true; marks: Mark[] } | Offline;
export type SaveMarkResult = { ok: true } | Offline;

type LoadProgressInput = { learnerId: string };
type SaveMarkInput = { learnerId: string; kind: MarkKind; itemId: string; known: boolean };

const OFFLINE: Offline = { ok: false, reason: 'offline' };

function field(input: unknown, name: string): unknown {
  return typeof input === 'object' && input !== null ? (input as Record<string, unknown>)[name] : undefined;
}

function validateLoad(input: unknown): LoadProgressInput {
  const learnerId = field(input, 'learnerId');
  if (!isLearnerId(learnerId)) throw new Error('learnerId must be 32 lowercase hex characters');
  return { learnerId };
}

function validateSave(input: unknown): SaveMarkInput {
  const { learnerId } = validateLoad(input);
  const kind = field(input, 'kind');
  const itemId = field(input, 'itemId');
  const known = field(input, 'known');
  if (!isMarkKind(kind)) throw new Error('kind must be verb, pronoun or word');
  if (!isItemId(itemId)) throw new Error('itemId must be 1 to 64 characters of a-z, 0-9 and -');
  if (typeof known !== 'boolean') throw new Error('known must be a boolean');
  return { learnerId, kind, itemId, known };
}

/** Null when DATABASE_URL is unset, as in local dev and CI. */
function database(): Db | null {
  return env.DATABASE_URL ? createDb(env.DATABASE_URL) : null;
}

function describe(error: unknown): string {
  const cause = (error instanceof Error && error.cause) || error;
  return cause instanceof Error ? cause.message : String(cause);
}

export const loadProgress = createServerFn({ method: 'GET' })
  .validator(validateLoad)
  .handler(async ({ data }): Promise<LoadProgressResult> => {
    const db = database();
    if (!db) return OFFLINE;
    try {
      const rows = await db
        .select({ kind: progress.kind, itemId: progress.itemId })
        .from(progress)
        .where(and(eq(progress.learnerId, data.learnerId), eq(progress.status, 'known')));
      return { ok: true, marks: rows };
    } catch (error) {
      console.error(`loadProgress failed: ${describe(error)}`);
      return OFFLINE;
    }
  });

export const saveMark = createServerFn({ method: 'POST' })
  .validator(validateSave)
  .handler(async ({ data }): Promise<SaveMarkResult> => {
    const db = database();
    if (!db) return OFFLINE;
    const now = new Date();
    const touchLearner = db
      .insert(learners)
      .values({ id: data.learnerId, createdAt: now, lastSeenAt: now })
      .onConflictDoUpdate({ target: learners.id, set: { lastSeenAt: now } });
    const writeMark = data.known
      ? db
          .insert(progress)
          .values({ learnerId: data.learnerId, kind: data.kind, itemId: data.itemId, status: 'known', updatedAt: now })
          .onConflictDoUpdate({
            target: [progress.learnerId, progress.kind, progress.itemId],
            set: { status: 'known', updatedAt: now },
          })
      : db
          .delete(progress)
          .where(
            and(eq(progress.learnerId, data.learnerId), eq(progress.kind, data.kind), eq(progress.itemId, data.itemId)),
          );
    try {
      // One HTTP round trip, run as a transaction: the learner row exists before the mark refers to it.
      await db.batch([touchLearner, writeMark]);
      return { ok: true };
    } catch (error) {
      console.error(`saveMark failed: ${describe(error)}`);
      return OFFLINE;
    }
  });
