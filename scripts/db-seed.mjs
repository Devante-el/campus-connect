// Seed data demo non-destruktif ke Postgres remote/Neon.
// Pemakaian: npm run db:seed             (tambah data demo kalau belum ada)
//            npm run db:seed -- --dry-run (validasi SQL lalu rollback, tanpa perubahan)
// File SQL: db/seed-demo.sql (hanya INSERT; ID demo di blok 1001+; tanpa TRUNCATE/DELETE/UPDATE).
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const seedFile = path.join(root, "db", "seed-demo.sql");
const dryRun = process.argv.includes("--dry-run");

const SEED_USERNAMES = [
  "devante",
  "aisyah_rahma",
  "bagas_pratama",
  "citra_lestari",
  "dimas_saputra",
  "fatimah_zahra",
  "galih_wicaksono",
  "hanif_abdurrahman",
  "intan_permata",
  "joko_susilo",
  "khansa_amira",
  "lukman_hakim",
];
const SEED_EMAILS = [
  "devante@unsia.ac.id",
  "aisyah@lipia.ac.id",
  "bagas@unsia.ac.id",
  "citra@unsia.ac.id",
  "dimas@unsia.ac.id",
  "fatimah@lipia.ac.id",
  "galih@unsia.ac.id",
  "hanif@unsia.ac.id",
  "intan@unsia.ac.id",
  "joko@unsia.ac.id",
  "khansa@lipia.ac.id",
  "lukman@unsia.ac.id",
];
const SEED_COMMUNITY_NAMES = ["Informatika", "Bahasa Arab", "Futsal Kampus", "Karier & Beasiswa"];
const EXPECTED_ADDED = {
  students: 12,
  communities: 4,
  members: 22,
  posts: 30,
  comments: 40,
  likes: 140,
  friendships: 15,
};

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
  const fileEnv = {
    ...parseEnvFile(path.join(root, ".env")),
    ...parseEnvFile(path.join(root, ".env.local")),
  };
  const env = { ...fileEnv, ...process.env };
  const raw = env.DATABASE_URL_UNPOOLED || env.DATABASE_URL;
  if (!raw) throw new Error("DATABASE_URL_UNPOOLED atau DATABASE_URL tidak ditemukan.");
  const url = new URL(raw);
  if (url.hostname.includes("-pooler")) {
    throw new Error("Seed butuh koneksi direct (tanpa -pooler). Isi DATABASE_URL_UNPOOLED di environment.");
  }
  return { raw, host: url.hostname, database: url.pathname.replace(/^\//, "") };
}

function formatCounts(c) {
  return `students=${c.students} communities=${c.communities} members=${c.members} posts=${c.posts} comments=${c.comments} likes=${c.likes} friendships=${c.friendships}`;
}

async function getCounts(client) {
  const { rows } = await client.query(`
    select
      (select count(*)::int from students) as students,
      (select count(*)::int from communities) as communities,
      (select count(*)::int from community_members) as members,
      (select count(*)::int from posts) as posts,
      (select count(*)::int from comments) as comments,
      (select count(*)::int from likes) as likes,
      (select count(*)::int from friendships) as friendships
  `);
  return rows[0];
}

async function inspectSeedState(client) {
  const params = [SEED_USERNAMES, SEED_EMAILS, SEED_COMMUNITY_NAMES];
  const signature = await client.query(
    `
    select
      (select count(*)::int from students
        where student_id between 1001 and 1012
          and username = any($1::text[])
          and email = any($2::text[])
          and auth_user_id is null) as students,
      (select count(*)::int from communities
        where community_id between 1001 and 1004
          and name = any($3::text[])) as communities,
      (select count(*)::int from posts where post_id between 1001 and 1030) as posts,
      (select count(*)::int from comments where comment_id between 1001 and 1040) as comments
    `,
    params,
  );
  const sig = signature.rows[0];
  if (sig.students === 12 && sig.communities === 4 && sig.posts === 30 && sig.comments === 40) {
    return "seeded";
  }

  const conflicts = await client.query(
    `
    select
      (select count(*)::int from students
        where student_id between 1001 and 1012
           or username = any($1::text[])
           or email = any($2::text[])
           or lower(email) = any($2::text[])) as students,
      (select count(*)::int from communities
        where community_id between 1001 and 1004
           or name = any($3::text[])) as communities,
      (select count(*)::int from posts where post_id between 1001 and 1030) as posts,
      (select count(*)::int from comments where comment_id between 1001 and 1040) as comments
    `,
    params,
  );
  const occupied = Object.entries(conflicts.rows[0]).filter(([, n]) => n > 0);
  if (occupied.length > 0) {
    const detail = occupied.map(([table, n]) => `${table}=${n}`).join(", ");
    throw new Error(
      `Seed dibatalkan karena ada data yang bentrok di ID/username/email/nama demo (${detail}). Tidak ada perubahan.`,
    );
  }
  return "clean";
}

const sql = readFileSync(seedFile, "utf8");
const sqlWithoutComments = sql.replace(/--.*$/gm, "");
if (/\b(truncate|delete|update|drop|alter)\b/i.test(sqlWithoutComments) || !/^\s*insert\s/i.test(sqlWithoutComments.trim())) {
  throw new Error("db/seed-demo.sql harus hanya berisi INSERT (tanpa TRUNCATE/DELETE/UPDATE/DROP/ALTER).");
}

const conn = resolveConnection();
const client = new pg.Client({ connectionString: conn.raw });
await client.connect();
try {
  await client.query("begin");
  const before = await getCounts(client);
  const state = await inspectSeedState(client);

  if (state === "seeded") {
    await client.query("rollback");
    console.log("Seed demo sudah ada (ID 1001+ terdeteksi). Tidak ada perubahan.");
    console.log(`kondisi sekarang: ${formatCounts(before)}`);
  } else {
    await client.query(sql);
    const after = await getCounts(client);
    const mismatches = Object.entries(EXPECTED_ADDED).filter(([key, n]) => after[key] - before[key] !== n);
    if (mismatches.length > 0) {
      throw new Error(`Jumlah baris seed tidak sesuai harapan: ${mismatches.map(([k]) => k).join(", ")}`);
    }

    if (dryRun) {
      await client.query("rollback");
      console.log(`dry-run OK: SQL valid; semua perubahan dibatalkan (tidak ada perubahan).`);
      console.log(`baris akan ditambah: ${formatCounts(EXPECTED_ADDED)}`);
    } else {
      await client.query("commit");
      console.log(`seed demo ditambahkan: ${formatCounts(EXPECTED_ADDED)}`);
      console.log(`baris sebelum: ${formatCounts(before)}`);
      console.log(`baris sesudah: ${formatCounts(after)}`);
      console.log("data lama (profil, postingan, komunitas, akun Neon Auth) tidak dihapus/diubah.");
      console.log(`target: ${conn.database} @ ${conn.host}`);
    }
  }
} catch (err) {
  await client.query("rollback").catch(() => {});
  console.error(`seed gagal: ${String(err.message).replace(/postgres(ql)?:\/\/\S+/g, "***")}`);
  process.exitCode = 1;
} finally {
  await client.end();
}
