import { Pool } from "pg";

/*
 * Satu Pool dipakai bersama semua server component dan server action.
 * Disimpan di globalThis supaya hot reload (next dev) tidak membuat pool baru tiap kali file berubah.
 */
const globalForDb = globalThis as unknown as { pgPool?: Pool };

export const pool =
  globalForDb.pgPool ??
  new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 2,
  });

if (process.env.NODE_ENV !== "production") {
  globalForDb.pgPool = pool;
}
