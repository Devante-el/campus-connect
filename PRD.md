# Campus Connect — PRD

Status: MVP jalan — DB `campus_connect` + seed + UI 7 layar + 404 + dark mode (default ikut sistem); build, `tsc`, lint lolos, alur diuji di browser
Owner: Devante El Asad
Mode: learning mode — satu file / satu blok per langkah, penjelasan per keputusan
Last updated: 2026-12-18

## Problem

Mahasiswa tidak punya satu tempat untuk berbagi postingan, mencari teman, berkomentar, dan
berkumpul di komunitas kampus — sekarang tersebar di grup WhatsApp/Instagram yang isinya tidak
bisa dicari atau di-query.

Untuk kita, **problem yang sebenarnya adalah belajar PostgreSQL**. Karena itu tiap fitur dipilih
karena memaksa satu konsep SQL yang mau dikuasai (JOIN, constraint, transaksi, agregasi, window
function, index), bukan sekadar "biar ada fitur". Aplikasi yang jalan adalah bukti belajarnya.

## Goals

- Aplikasi web yang jalan end-to-end: feed, posting, komentar, teman, komunitas.
- Paham PostgreSQL dari dalam: desain skema, constraint, relasi, query, sampai baca `EXPLAIN`.
- Bisa menjawab "kenapa tabelnya begini" untuk setiap tabel dan "kenapa query ini cepat/lambat".

## Non-goals

Daftar ini yang menahan scope creep:

- Auth sungguhan (password, register, email verification, reset). Pakai **demo login**: pilih
  mahasiswa dari daftar seed, tanpa password. Ini alat belajar, bukan batas keamanan.
- Notifikasi, chat/DM, follow, edit post, upload gambar/video.
- Search engine, trending, rekomendasi, mobile app.
- ORM (Prisma/Drizzle) — SQL-nya harus terlihat semua.
- Deploy / hosting. Jalan di lokal (`localhost`) saja.

## Users and main flows

- **Mahasiswa (demo login)**: pilih akun di `/login` → feed berisi post semua mahasiswa (atau
  teman) → like/unlike post → buka post untuk komentar → buat post sendiri → cari teman di
  `/friends` → kirim pertemanan → terima/tolak → lihat komunitas di `/communities` → gabung →
  buat post di feed komunitas → lihat profil: teman + statistik (jumlah post, komentar, like,
  komunitas).

## Scope — MVP

| In | Out |
|---|---|
| Demo login (cookie `student_id`, pilih dari seed) | Password, register, role/permission |
| Feed: daftar post + nama mahasiswa + jumlah komentar & like | Bookmark, share, attachment |
| Like/unlike post | Emoji reaction, like pada komentar |
| Buat & hapus post milik sendiri | Edit post, draft, scheduled post |
| Detail post + tambah komentar | Nested comment / reply |
| Request teman: kirim, terima, tolak; daftar teman | Block, mute, unfriend (masuk M5 kalau perlu) |
| Daftar & detail komunitas, gabung/keluar | Admin komunitas penuh (kick/ban); cukup role 'admin' di tabel |
| Post di dalam komunitas (`community_id` opsional) | Kategori/tag komunitas, private community |
| Profil: info, jumlah post/komentar/teman | Avatar upload (pakai inisial warna) |
| Seed data: ~12 mahasiswa, ~30 post, ~40 komentar, ~15 pertemanan, 4 komunitas | i18n selain Bahasa Indonesia |

## Design reference

**Ada — v3 (25 Des 2026): set Stitch baru** `Workspace/references/campus_connect_reference` (14 layar, token Material 3, sidebar transparan tanpa kotak container sesuai permintaan user). Arah, token, pemetaan panel ada di `design.md` § 0x dan `src/app/globals.css`. Riwayat: v2 = pin Pinterest (24 Des, arsip di `design.md` § 0); v1 = set Stitch 17 Des.

**Arsip v2 (24 Des 2026): pin Pinterest** `https://id.pinterest.com/pin/4574037118044988/`
(salinan `design/reference-pin/pin-4574037118044988.jpg`). User minta merombak UI yang lama karena
terasa membosankan; pin dipakai sebagai referensi struktur & bahasa visual (gelap, serif editorial,
dock kaca, aksen hangat). Arah, token, pemetaan panel ada di `design.md` § 0 dan `src/app/globals.css`.
Riwayat: v1 dibuat user dengan Google Stitch (17 Des), 8 screenshot di
`C:\Users\ASUS\Documents\Workspace\references\campus_connect_reference`; izin improvisasi tetap berlaku
("boleh improvisasi supaya tidak sloppy"). Brief fitur + user flow tetap `design.md` bagian 1–10.

Tambahan dari user (17 Des): **toggle dark theme, default mengikuti sistem** (`prefers-color-scheme`),
pilihan manual disimpan di `localStorage`.

Batasan tetap:

- Bahasa Indonesia; istilah teknis (SQL, nama tabel/kolom) tetap Inggris.
- Ada indikator yang jelas "login demo sebagai <nama>" — supaya tidak tertukar dengan auth asli.
- Desktop dan HP (HP dipakai untuk cek cepat), aksesibilitas dasar (kontras AA, fokus keyboard,
  target sentuh 44px).

## Stack

| Layer | Pilihan | Alasan |
|---|---|---|
| Frontend | Next.js (App Router) + TypeScript + Tailwind | Kamu sudah kenal React/Next; energinya tersimpan untuk PostgreSQL |
| Backend | Server Actions + Server Components di app yang sama | Tidak perlu API terpisah untuk 7 tabel |
| Data | PostgreSQL 18 lokal (service `postgresql-x64-18`, :5432, DB `campus_connect`) | Sudah terpasang di mesin ini; kita pegang langsung database-nya |
| Query | Driver `pg` + SQL mentah di file query terpisah | SQL terlihat utuh; tanpa ORM yang menyembunyikan query |
| Auth | Demo login: pilih student seed, simpan `student_id` di cookie | Fokus ke SQL, bukan session/password |
| Hosting | Lokal saja | Non-goal |

Catatan: stack **dikonfirmasi user** (17 Des): Next.js + `pg` + SQL mentah. Integrasi Next.js +
React (server component baca lewat `pg` → props ke komponen; tulis lewat server action)
dijelaskan saat M1b.

## Belajar PostgreSQL — konsep per milestone

| Milestone | Fitur | Konsep PostgreSQL yang dilatih |
|---|---|---|
| M1a | Skema 7 tabel + seed + reset/check script | DDL (`CREATE TABLE`), tipe data (`integer generated by default as identity`, `text`, `timestamptz`, `boolean`), constraint: `PRIMARY KEY`, `FOREIGN KEY`, `UNIQUE`, `NOT NULL`, `CHECK`, `DEFAULT`, `ON DELETE CASCADE/SET NULL`; `\dt`, `\d <tabel>` di psql; perbedaan `timestamptz` vs `timestamp` |
| M1b | Next.js membaca DB, `/feed` read-only | `Pool` dari `pg`, connection string di env, query `SELECT ... JOIN ... ORDER BY`, server component |
| M2 | Post, komentar, like | `INSERT ... RETURNING`, FK, `JOIN` beberapa tabel, `ORDER BY` + `LIMIT/OFFSET`, `COUNT(*) GROUP BY`, subquery di `SELECT`, `ON CONFLICT DO NOTHING`, `DELETE` baris milik sendiri |
| M3 | Pertemanan | Self-referencing FK (dua kali ke `students`), composite primary key, `CHECK (student_id <> friend_id)`, `EXISTS`/`NOT EXISTS`, transaksi (`BEGIN`/`COMMIT`) saat menerima request, update status bersyarat |
| M4 | Komunitas | Join table many-to-many, `COUNT` + `HAVING`, window function (`ROW_NUMBER() OVER (PARTITION BY ...)` untuk ranking post per komunitas), keyset pagination (cursor `(created_at, post_id)`), index pada FK, `EXPLAIN ANALYZE` |
| M5 | Profil + polish | View, CTE (`WITH`), `LEFT JOIN` + `COUNT` untuk statistik termasuk nol, `ILIKE` untuk cari mahasiswa/komunitas, trigger `updated_at` (opsional), `pg_dump`/restore |

Setiap milestone berhenti di "verifikasi": query dijalankan langsung ke DB dan hasilnya
ditunjukkan — bukan hanya "kode sudah ditulis".

## Data model

Nama tabel dan kolom mengikuti daftar dari user; kolom tambahan ditandai `+`.

```
students
  student_id   integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY
  username     text NOT NULL UNIQUE          -- tanpa spasi, unik
  email        text NOT NULL UNIQUE
  full_name    text NOT NULL
  bio          text                            -- opsional
  created_at   timestamptz NOT NULL DEFAULT now()

posts
  post_id      integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY
  student_id   integer NOT NULL REFERENCES students(student_id) ON DELETE CASCADE
  community_id integer NULL REFERENCES communities(community_id) ON DELETE SET NULL   -- + (disetujui 17 Des)
  content      text NOT NULL CHECK (length(btrim(content)) BETWEEN 1 AND 2000)
  created_at   timestamptz NOT NULL DEFAULT now()

comments
  comment_id   integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY
  post_id      integer NOT NULL REFERENCES posts(post_id) ON DELETE CASCADE
  student_id   integer NOT NULL REFERENCES students(student_id) ON DELETE CASCADE
  content      text NOT NULL CHECK (length(btrim(content)) BETWEEN 1 AND 1000)
  created_at   timestamptz NOT NULL DEFAULT now()

likes                                              -- tabel relasi murni, tanpa like_id
  post_id      integer NOT NULL REFERENCES posts(post_id) ON DELETE CASCADE
  student_id   integer NOT NULL REFERENCES students(student_id) ON DELETE CASCADE
  created_at   timestamptz NOT NULL DEFAULT now()
  PRIMARY KEY (post_id, student_id)                -- satu mahasiswa satu kali per post

friendships
  student_id   integer NOT NULL REFERENCES students(student_id) ON DELETE CASCADE  -- pengirim request
  friend_id    integer NOT NULL REFERENCES students(student_id) ON DELETE CASCADE  -- penerima
  status       text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','accepted','declined'))
  created_at   timestamptz NOT NULL DEFAULT now()
  responded_at timestamptz NULL                 -- + diisi saat accepted/declined
  PRIMARY KEY (student_id, friend_id)
  CHECK (student_id <> friend_id)
  -- Catatan: PK ini masih membolehkan baris A→B dan B→A sekaligus (dua request arah
  -- berlawanan). Cara menutupnya (unique index pada pasangan terurut least/greatest)
  -- dibahas di M3.

communities
  community_id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY
  name         text NOT NULL UNIQUE
  description  text
  created_by   integer NULL REFERENCES students(student_id) ON DELETE SET NULL   -- +
  created_at   timestamptz NOT NULL DEFAULT now()

community_members
  community_id integer NOT NULL REFERENCES communities(community_id) ON DELETE CASCADE
  student_id   integer NOT NULL REFERENCES students(student_id) ON DELETE CASCADE
  role         text NOT NULL DEFAULT 'member' CHECK (role IN ('member','admin'))  -- +
  joined_at    timestamptz NOT NULL DEFAULT now()                                   -- +
  PRIMARY KEY (community_id, student_id)
```

Relasi:

```
students 1───N posts 1───N comments (comments.student_id → students)
posts    1───N likes N───1 students (PK gabungan (post_id, student_id))
students 1───N friendships (student_id dan friend_id dua-duanya → students)
students N───M communities lewat community_members
communities 1───N posts (community_id, opsional)
```

Index yang ada: tambahan user `comments(post_id)` dan `students` unique `lower(email)`.
Sengaja **belum** ada: index kolom FK lainnya (Postgres tidak membuatnya otomatis — bahan M4),
kolom `updated_at` (bahan M5 trigger).

## Routes (sudah dibuat)

```
/                       Feed semua post
/login                  Pilih mahasiswa (demo login)
/posts/[post_id]        Detail post + komentar
/profile/[username]     Profil + statistik + teman
/friends                Teman + request masuk/keluar
/communities            Daftar komunitas + jumlah member
/communities/[id]       Detail komunitas + member + post komunitas (design.md)
```

## Rencana file (learning mode — satu file per langkah; ✅ = sudah ada)

| File | Peran |
|---|---|
| `db/schema.sql` | ✅ Semua DDL: 7 tabel + constraint, urut supaya FK valid; reset idempoten (`DROP SCHEMA`) |
| `db/seed.sql` | ✅ Data dummy (12 mahasiswa, 30 post, 40 komentar, 140 like, 15 pertemanan, 4 komunitas, 22 keanggotaan) |
| `scripts/db-reset.mjs` | ✅ `npm run db:reset` — jalankan `schema.sql` + `seed.sql`, cetak rekap baris (pakai `pg`, baca `.env.local`) |
| `scripts/db-check.mjs` | ✗ belum dibuat — verifikasi dilakukan dengan psql manual + smoke test di browser |
| `.env.local` | `DATABASE_URL` Postgres lokal (tidak masuk git) |
| `src/lib/db.ts` | ✅ Satu `Pool` `pg` dari `DATABASE_URL` |
| `src/lib/queries/*.ts` | ✅ Satu file per domain (posts, students, communities, friends) — tiap fungsi = satu query SQL bernama |
| `src/lib/session.ts` | ✅ Baca/tulis cookie demo login `student_id` |
| `src/lib/actions.ts` | ✅ Server action tulis (post, komentar, like, teman, komunitas) + `revalidatePath` |
| `src/app/**` | ✅ Rute: halaman server component + form yang memanggil server action |
| `src/components/**` | ✅ Komponen reusable (PostCard, CommentForm, Nav, Rail, ThemeToggle, dst.) |
| `src/content/ui.ts` | — tidak dipakai; teks UI ditulis langsung di komponen (lebih mudah dibaca saat belajar) |

M1a hanya menyentuh `db/`, `scripts/`, `.env.local`. Sisanya setelah design reference masuk.

## Milestones

1. **M1a — fondasi database.** ✅ `schema.sql` + DB `campus_connect` + `db/seed.sql` terpasang;
   `npm run db:reset` tersedia. Smoke test constraint (BEGIN…ROLLBACK) lolos: like ganda,
   self-friend, post kosong, username invalid, FK gagal semuanya ditolak.
2. **M1b — walking skeleton app.** ✅ Next.js 16 + `pg` + `/feed` baca DB; login demo cookie;
   tema terang/gelap ikut sistem; shell responsif (sidebar desktop, bottom nav HP).
3. **M2 — post, komentar, like.** ✅ Buat/hapus post (hanya milik sendiri), detail post, komentar,
   like/unlike (PK gabungan + `ON CONFLICT`), hitungan komentar/like di feed.
4. **M3 — pertemanan.** ✅ Kirim/terima/tolak; daftar teman + filter `tab`; status 2 arah di profil;
   update `accepted` memakai `UPDATE … WHERE status='pending'` (cek baris terkena).
5. **M4 — komunitas.** ✅ Daftar + filter gabung/cari; detail; join/leave; post khusus komunitas;
   jabatan admin dari seed (belum ada UI admin). **Belum:** keyset pagination, window function,
   index FK + `EXPLAIN ANALYZE` — bahan belajar berikutnya.
6. **M5 — profil & polish.** ✅ Statistik 5 angka (`LEFT JOIN` + `COUNT`, termasuk nol), pencarian
   `ILIKE` di teman/komunitas, halaman error/loading/404, dark mode. **Belum:** view/CTE materi,
   trigger `updated_at`, `pg_dump`/restore.

## Risks and unknowns

- **Koneksi DB sudah beres.** `.env.local` berisi `DATABASE_URL` user `postgres` ke DB `postgres`
  (bootstrap) — password mengandung `@` sehingga harus ditulis `%40` di URL (libpq memotong di `@`
  pertama dan error `could not translate host name`). `.env.local` wajib masuk `.gitignore` saat
  repo dibuat. Koneksi terverifikasi: PostgreSQL 18.6, `::1:5432`.
- **`psql` tidak ada di PATH** (`C:\Program Files\PostgreSQL\18\bin\psql.exe`). Script Node pakai
  `pg` jadi tidak bergantung PATH; psql manual pakai path penuh.
- **Demo login = siapa saja bisa jadi siapa saja.** Diterima, karena lokal dan alat belajar.
- **Design reference sudah ada** (8 screenshot Stitch) → tidak lagi memblok; token visual
  diterjemahkan ke `globals.css`.
- **`loading.tsx` di segmen induk membuat 404 jadi HTTP 200** (Suspense men-stream header sebelum
  `notFound()` dievaluasi). Solusi: skeleton hanya di route group daun `(app)/(feed)`; rute lain
  tanpa `loading.tsx`, sehingga `/posts/999` dkk. benar-benar 404.
- **Verifikasi status & UI harus di build produksi** (`npm run start`), bukan `next dev`; cek
  `curl -o /dev/null -w '%{http_code}'` untuk rute yang ada vs tidak ada.
- **Windows service `postgresql-x64-18`** harus jalan (`sc start` kalau mati).

## Open questions

1. Materi lanjutan mana yang mau dibahas dulu di learning mode: (a) index FK + `EXPLAIN ANALYZE`,
   (b) window function untuk ranking post per komunitas, (c) keyset pagination, (d) trigger
   `updated_at` + `pg_dump`? Fiturnya sudah jalan; yang tersisa adalah konsep SQL-nya.
2. Role terpisah `campus_app` (belajar GRANT/privileges) belum dipakai — untuk sekarang user
   `postgres`; pindah kalau sudah mau.

Terjawab 17 Des: stack Next.js + `pg` + SQL mentah ✅ · `posts.community_id` ✅ · likes masuk MVP ✅
Terjawab 18 Des: design reference (8 screenshot Stitch) ✅ · dark theme default sistem ✅ ·
seed + reset script ✅ · UI & semua alur MVP ✅
