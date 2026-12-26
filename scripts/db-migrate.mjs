// Jalankan migrasi SQL non-destruktif di db/migrations.
// Pemakaian: npm run db:migrate
// Koneksi memakai DATABASE_URL_UNPOOLED (direct) di Neon; DATABASE_URL dipakai kalau unpooled tidak ada.
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const migrationsDir = path.join(root, "db", "migrations");

function parseEnvFile(file) {
  let raw;
  try {
    raw = readFileSync(file, "utf8");
  } catch {
    return {};
  }
  const out = {};
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const withoutExport = trimmed.startsWith("export ") ? trimmed.slice(7).trim() : trimmed;
    const eq = withoutExport.indexOf("=");
    if (eq < 0) continue;
    const key = withoutExport.slice(0, eq).trim();
    const value = withoutExport
      .slice(eq + 1)
      .trim()
      .replace(/^["']|["']$/g, "");
    out[key] = value;
  }
  return out;
}

function resolveConnection() {
  const fileEnv = { ...parseEnvFile(path.join(root, ".env")), ...parseEnvFile(path.join(root, ".env.local")) };
  const env = { ...fileEnv, ...process.env };
  const raw = env.DATABASE_URL_UNPOOLED || env.DATABASE_URL;
  if (!raw) throw new Error("DATABASE_URL_UNPOOLED atau DATABASE_URL tidak ditemukan.");
  const url = new URL(raw);
  if (url.hostname.includes("-pooler")) {
    throw new Error(
      "Migrasi butuh koneksi direct (tanpa -pooler). Isi DATABASE_URL_UNPOOLED atau DATABASE_URL direct di environment.",
    );
  }
  return { raw, host: url.hostname, database: url.pathname.replace(/^\//, "") };
}

const conn = resolveConnection();
const files = readdirSync(migrationsDir)
  .filter((name) => name.endsWith(".sql"))
  .sort();

const client = new pg.Client({ connectionString: conn.raw });
await client.connect();
try {
  await client.query("select pg_advisory_lock(hashtext('campus_connect_migrations'))");
  await client.query(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      id          text primary key,
      filename    text not null,
      applied_at  timestamptz not null default now()
    )
  `);

  const applied = await client.query("select id from schema_migrations");
  const appliedIds = new Set(applied.rows.map((row) => row.id));
  let count = 0;

  for (const filename of files) {
    const id = filename.slice(0, filename.indexOf("_")) || filename;
    if (appliedIds.has(id)) continue;

    const sql = readFileSync(path.join(migrationsDir, filename), "utf8");
    await client.query("begin");
    try {
      await client.query(sql);
      await client.query("insert into schema_migrations (id, filename) values ($1, $2)", [id, filename]);
      await client.query("commit");
      console.log(`applied ${filename}`);
      count += 1;
    } catch (err) {
      await client.query("rollback");
      console.error(`gagal ${filename}: ${err.message}`);
      process.exitCode = 1;
      break;
    }
  }

  if (count === 0) console.log(`tidak ada migrasi baru (${files.length} file sudah diterapkan).`);
  console.log(`target: ${conn.database} @ ${conn.host}`);
} finally {
  await client.query("select pg_advisory_unlock(hashtext('campus_connect_migrations'))").catch(() => {});
  await client.end();
}
