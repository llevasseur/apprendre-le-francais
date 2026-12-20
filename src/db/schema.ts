import { pgEnum, pgTable, primaryKey, text, timestamp } from 'drizzle-orm/pg-core';
import { markKinds } from '../lib/marks.ts';

// The only state the site saves (ADR 0004). A learner is a random id with no name or email.

export const progressKind = pgEnum('progress_kind', markKinds);

export const learners = pgTable('learners', {
  id: text('id').primaryKey(),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  lastSeenAt: timestamp('last_seen_at', { withTimezone: true }).notNull().defaultNow(),
});

export const progress = pgTable(
  'progress',
  {
    learnerId: text('learner_id')
      .notNull()
      .references(() => learners.id, { onDelete: 'cascade' }),
    kind: progressKind('kind').notNull(),
    itemId: text('item_id').notNull(),
    /** `known` is the only status so far; unmarking deletes the row. */
    status: text('status').notNull().default('known'),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [primaryKey({ columns: [table.learnerId, table.kind, table.itemId] })],
);
