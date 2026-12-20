// Applies the SQL in drizzle/ to the database in DATABASE_URL. Run: pnpm db:migrate
// Replaces `drizzle-kit migrate`, which exits 1 without printing why the connection failed.
// Prints the target host and database, never the password.
import { fileURLToPath } from 'node:url';
import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import { migrate } from 'drizzle-orm/neon-http/migrator';

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  console.error('DATABASE_URL is not set. Export it, or put it in .env (see .env.example).');
  process.exit(1);
}

let target: string;
try {
  const url = new URL(databaseUrl);
  target = `${url.hostname}/${url.pathname.slice(1)}`;
} catch {
  console.error('DATABASE_URL is not a valid URL.');
  process.exit(1);
}

const migrationsFolder = fileURLToPath(new URL('../drizzle', import.meta.url));

try {
  await migrate(drizzle({ client: neon(databaseUrl) }), { migrationsFolder });
  console.log(`Migrations applied to ${target}.`);
} catch (error) {
  // Drizzle wraps the driver error; the real message lives on `cause`.
  const cause = (error instanceof Error && error.cause) || error;
  const message = cause instanceof Error ? cause.message : String(cause);
  console.error(`Migrate failed for ${target}: ${message}`);
  process.exitCode = 1;
}
