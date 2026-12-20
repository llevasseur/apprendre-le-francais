import { defineConfig } from 'drizzle-kit';

// `pnpm db:generate` writes SQL migrations into drizzle/ from the schema. It needs no
// database. `pnpm db:migrate` applies them with scripts/db-migrate.ts.
export default defineConfig({
  dialect: 'postgresql',
  schema: './src/db/schema.ts',
  out: './drizzle',
  strict: true,
});
