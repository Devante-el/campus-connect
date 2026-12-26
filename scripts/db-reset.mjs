// Reset database Campus Connect ke kondisi awal: schema.sql lalu seed.sql.
// Pemakaian: npm run db:reset   (membaca DATABASE_URL dari .env.local)
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function readDatabaseUrl() {
  const raw = readFileSync(path.join(root, ".env.local"), "utf8");
  const line = raw
    .split(/\r?\n/)
    .map((l) => l.trim())
    .find((l) => l.startsWith("DATABASE_URL="));
  if (!line) throw new Error("DATABASE_URL tidak ada di .env.local");
  return line.slice("DATABASE_URL=".length).trim().replace(/^["']|["']$/g, "");
}

const databaseUrl = readDatabaseUrl();
const host = new URL(databaseUrl).hostname;
const isLocal = host === "localhost" || host === "127.0.0.1" || host === "::1";
if (process.env.NODE_ENV === "production" || !isLocal) {
  throw new Error("db:reset hanya boleh di Postgres lokal (localhost). Database remote/Neon pakai npm run db:migrate.");
}
const client = new pg.Client({ connectionString: databaseUrl });
await client.connect();
try {
  await client.query(readFileSync(path.join(root, "db/schema.sql"), "utf8"));
  await client.query(readFileSync(path.join(root, "db/seed.sql"), "utf8"));
  const { rows } = await client.query(`
    select
      (select count(*) from students) as students,
      (select count(*) from communities) as communities,
      (select count(*) from community_members) as members,
      (select count(*) from posts) as posts,
      (select count(*) from comments) as comments,
      (select count(*) from likes) as likes,
      (select count(*) from friendships) as friendships
  `);
  const c = rows[0];
  console.log(
    `db direset: students=${c.students} communities=${c.communities} members=${c.members} posts=${c.posts} comments=${c.comments} likes=${c.likes} friendships=${c.friendships}`,
  );
} finally {
  await client.end();
}
