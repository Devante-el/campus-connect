# Campus Connect — Design Brief

Fitur dan user flow untuk pembuatan referensi desain UI.
Status: referensi untuk desainer (user) — belum ada desain.
Last updated: 2026-12-17

Dokumen ini menjawab: **layar apa saja yang ada, isinya apa, aksinya apa, state-nya apa, dan
alurnya bagaimana.** Arah visual (warna, tipografi, bentuk, ikon, suasana) sepenuhnya keputusan
desainer — tidak ditentukan di sini.

Berkas terkait: `PRD.md` (scope & data model), `db/schema.sql` (tabel & constraint).

---

## 1. Ringkasan produk

Social network kampus. Mahasiswa membuat akun lewat **demo login** (pilih salah satu mahasiswa
dari data seed, tanpa password), lalu bisa: membaca feed postingan, memberi like, berkomentar,
membuat postingan (di feed umum atau di komunitas), mengirim & menerima pertemanan, bergabung
ke komunitas, dan melihat profil mahasiswa lain.

Ini aplikasi belajar PostgreSQL — kesederhanaan disengaja. Tidak ada foto, tidak ada notifikasi,
tidak ada chat, tidak ada edit profil.

## 2. Batasan tetap (apa pun arah desainnya)

- **Bahasa Indonesia** untuk semua teks UI. Istilah teknis (username, like) tetap Inggris.
- **7 layar** (bagian 3) + 404; versi **HP 390 px** dan **desktop 1280 px**.
- **4 tujuan navigasi utama** (Feed, Teman, Komunitas, Profil) harus terjangkau **satu tap** di HP,
  dan item aktif harus jelas tanpa mengandalkan warna saja.
- **Avatar = inisial di lingkaran berwarna** (nama mahasiswa). Tidak ada upload foto; tidak ada
  gambar di post. Warna inisial boleh dari set warna terbatas yang diturunkan dari username.
- **Indikator demo login** selalu kelihatan: "Masuk sebagai <nama>" + tombol "Ganti akun".
- **Aksesibilitas**: kontras teks ≥ 4.5:1, fokus keyboard kelihatan, target sentuh ≥ 44 px.
- **State wajib ada** di setiap layar: kosong (empty), loading, error. Teks state disiapkan di
  bagian 7.
- Data yang ditampilkan hanya yang ada di DB — jangan menampilkan nilai palsu (mis. "0 like"
  hanya kalau memang 0, bukan angka karangan).

## 3. Daftar layar

| Rute | Layar | Isi utama |
|---|---|---|
| `/login` | Pilih akun (demo login) | Daftar 12 mahasiswa seed untuk masuk |
| `/` | Feed kampus | Composer post + daftar post terbaru semua mahasiswa |
| `/posts/[post_id]` | Detail post | Post penuh, like, daftar komentar, form komentar |
| `/profile/[username]` | Profil mahasiswa | Identitas, statistik, tombol pertemanan, post miliknya |
| `/friends` | Teman | Permintaan masuk, request terkirim, daftar teman, cari mahasiswa |
| `/communities` | Daftar komunitas | Kartu 4 komunitas seed + anggota |
| `/communities/[id]` | Detail komunitas | Info komunitas, anggota, composer + post komunitas |
| `*` | 404 | Halaman tidak ditemukan |

Catatan: `/communities/[id]` memakai id angka; `/profile/[username]` memakai username
(`[a-z0-9_]{3,30}`).

---

## 4. Fitur & isi tiap layar

### 4.1 `/login` — Pilih akun (demo login)

Satu-satunya pintu masuk. Tidak ada form password, tidak ada tombol daftar.

- Judul + kalimat penjelas: "Ini login demo — pilih salah satu mahasiswa untuk masuk. Tanpa
  password."
- Daftar 12 mahasiswa seed, satu baris/tema per mahasiswa: **avatar inisial**, `full_name`,
  `@username`, `bio` (1 baris, terpotong elipsis).
- Klik satu baris → masuk sebagai mahasiswa itu → diarahkan ke `/feed`.
- State: tidak ada yang kosong (seed selalu ada).

### 4.2 `/` — Feed kampus

- **Header**: judul "Campus Connect"; indikator demo login ("Masuk sebagai <nama>") + "Ganti akun".
- **Composer** (di atas daftar):
  - textarea placeholder "Tulis sesuatu…", counter `0/2000`.
  - dropdown komunitas: "— Tanpa komunitas —" + 4 komunitas; default tanpa komunitas.
  - tombol "Posting" — disabled kalau isi kosong atau hanya spasi; setelah sukses textarea
    kembali kosong dan post baru muncul paling atas.
- **Daftar post**, urutan terbaru dulu. Satu post = satu **PostCard**:
  - avatar inisial, `full_name`, `@username`, waktu relatif;
  - **badge komunitas** (nama komunitas) kalau post punya `community_id`; post biasa tanpa badge;
  - isi post (maks 2000 karakter);
  - tombol **like** + jumlah like; state "belum di-like" dan "sudah di-like" harus beda jelas
    lewat bentuk/label, bukan cuma warna (mis. ikon terisi vs garis + teks/screen-reader);
  - jumlah komentar + tautan "Lihat komentar" / klik kartu → `/posts/[post_id]`;
  - kalau post milik yang login: tombol "Hapus" → dialog konfirmasi ("Hapus postingan ini?
    Komentar dan like-nya ikut terhapus.") → post hilang dari feed.
- Tombol **"Muat lebih banyak"** di bawah daftar (post berbasis cursor; cukup satu tombol).
- Empty: "Belum ada postingan. Jadilah yang pertama menulis."
- Loading: skeleton kartu (3–4 kartu). Error: pesan inline "Gagal memuat feed. Coba lagi." + tombol.

### 4.3 `/posts/[post_id]` — Detail post

- Post yang sama seperti PostCard, ditampilkan penuh (tanpa terpotong): avatar, nama, username,
  waktu, badge komunitas, isi, like + jumlah, tombol hapus kalau pemilik.
- **Daftar komentar**, urut terlama dulu. Satu komentar: avatar inisial, `full_name`,
  `@username`, waktu relatif, isi (maks 1000 karakter).
- **Form komentar** di bawah daftar: textarea "Tulis komentar…", counter `0/1000`, tombol
  "Kirim komentar" (disabled kalau kosong). Setelah sukses, komentar muncul paling bawah dan
  form kosong lagi.
- Empty komentar: "Belum ada komentar. Tulis komentar pertama."
- 404: "Postingan tidak ditemukan" + tautan "Kembali ke feed".

### 4.4 `/profile/[username]` — Profil

- **Header profil**: avatar inisial besar, `full_name`, `@username`, `bio` (kalau kosong tampil
  "Belum ada bio."), "Bergabung sejak <bulan tahun>" (dari `created_at`).
- **Statistik** (5 angka, nol tetap ditampilkan):
  `Postingan` · `Komentar` · `Like diterima` · `Teman` · `Komunitas`
  (Like diterima = total like pada semua post miliknya; Teman = pertemanan berstatus accepted.)
- **Tombol pertemanan** — hanya saat melihat profil orang lain:
  - belum ada relasi → "Tambah teman";
  - kita sudah mengirim request (`pending`, kita pengirim) → "Menunggu persetujuan" (disabled);
  - dia mengirim request ke kita (`pending`, dia pengirim) → "Terima permintaan" + "Tolak";
  - sudah teman (`accepted`) → "Sudah berteman" (disabled);
  - status `declined` → tombol "Tambah teman" muncul lagi.
  - Lihat profil sendiri: label "Profilmu" saja, tanpa tombol tambah (edit profil tidak ada).
- **Post miliknya**: daftar PostCard (terbaru dulu), dengan tombol hapus kalau itu memang
  profil yang login. Empty: "Belum ada postingan."
- **Teman** (opsional satu blok, kalau tempatnya cukup): avatar inisial + nama, klik → profil.
  Empty: "Belum punya teman."
- 404: "Mahasiswa tidak ditemukan" + tautan ke feed.

### 4.5 `/friends` — Teman

- **Pencarian "Cari mahasiswa"**: input (nama atau username); hasil maksimal 10 baris — avatar,
  `full_name`, `@username`, dan tombol aksi sesuai status relasi: "Tambah teman" / "Menunggu" /
  "Terima" / "Sudah teman". Diri sendiri tidak muncul di hasil.
  Empty hasil: "Tidak ada mahasiswa yang cocok."
- **Tiga bagian/tab** — masing-masing dengan hitungan:
  1. **Permintaan masuk (n)**: baris berisi avatar, nama, `@username`, waktu relatif, tombol
     "Terima" dan "Tolak". Setelah aksi, baris pindah/hilang (Terima → masuk daftar Teman).
     Empty: "Belum ada permintaan masuk."
  2. **Terkirim (n)**: avatar, nama, `@username`, status "Menunggu" (tidak ada tombol batal).
     Empty: "Belum ada permintaan terkirim."
  3. **Teman (n)**: avatar, nama, `@username`, tombol/tautan "Lihat profil".
     Empty: "Belum ada teman. Cari mahasiswa di atas untuk mulai."
- Loading & error sama polanya dengan feed.

### 4.6 `/communities` — Daftar komunitas

- Empat kartu komunitas seed (atau jumlah anggota seed): `name`, `description` (ringkas 1–2 baris),
  `N anggota`, dan status keanggotaan: kalau belum → tombol "Gabung"; kalau sudah → badge
  "Diikuti" + "Keluar". Klik nama/kartu → `/communities/[id]`.
- Tidak ada tombol "Buat komunitas" (di luar MVP).
- Empty: "Belum ada komunitas."

### 4.7 `/communities/[id]` — Detail komunitas

- **Header**: `name`, `description` penuh, `N anggota`, tombol "Gabung" (kalau belum anggota) atau
  "Keluar" (kalau sudah); saat sudah anggota boleh ada badge "Anggota".
- **Anggota**: daftar avatar inisial + `full_name` (opsional `@username`), badge "Admin" untuk
  `role = 'admin'`, admin di urutan pertama. Kalau daftar panjang boleh "Lihat semua anggota (N)".
- **Composer post komunitas**: sama seperti composer feed, tapi komunitasnya terkunci (otomatis
  komunitas ini, tanpa dropdown).
- **Post komunitas**: PostCard yang `community_id`-nya = komunitas ini, terbaru dulu, dengan
  badge komunitas.
- Empty post: "Belum ada postingan di komunitas ini. Mulai dengan menulis post pertama."
- 404: "Komunitas tidak ditemukan" + tautan ke daftar komunitas.

### 4.8 Navigasi & chrome global

- **4 tujuan utama**: Feed, Teman, Komunitas, Profil (Profil = profil mahasiswa yang login).
  Item aktif ditandai bentuk + teks (bukan warna saja).
- **Indikator demo login** ("Masuk sebagai <nama>") + "Ganti akun" terlihat dari semua layar
  utama; "Ganti akun" → `/login`.
- HP: 4 tujuan terjangkau satu tap (mis. bar bawah atau menu bawah); desktop: navigasi atas atau
  samping — bentuknya bebas.
- Logo/nama "Campus Connect" tampil di shell.

### 4.9 404

- "Halaman tidak ditemukan" + tombol "Kembali ke feed".

---

## 5. User flow

**A. Masuk pertama kali**
`/` (belum ada cookie) → diarahkan ke `/login` → pilih mahasiswa → `/feed`. Header menampilkan
"Masuk sebagai <nama>".

**B. Ganti akun**
`/feed` → "Ganti akun" → `/login` → pilih mahasiswa lain → `/feed` sebagai dia.

**C. Like / unlike**
`/feed` → klik tombol like di PostCard → angka +1, tampilan berubah ke state "sudah di-like";
klik lagi → angka −1, kembali. Bisa juga dari detail post.

**D. Buat post biasa**
`/feed` → tulis di composer → "Posting" (disabled selama kosong) → post baru muncul paling atas
feed, textarea kosong. Kalau tulis > 2000 karakter, counter memberi tanda lewat batas dan
tombol disabled.

**E. Komentar**
`/feed` (klik kartu post) → `/posts/[post_id]` → tulis komentar → "Kirim komentar" → komentar
muncul di bawah daftar; jumlah komentar di feed ikut naik.

**F. Hapus post**
PostCard milik sendiri → "Hapus" → dialog konfirmasi → post hilang dari feed, daftar post
komunitas, dan profil (komentar + like ikut terhapus di DB).

**G. Cari & tambah teman — jalur dua akun**
1. Sebagai A: `/friends` → "Cari mahasiswa" → ketik nama → tombol "Tambah teman" (berubah
   "Menunggu").
2. Ganti akun ke B → `/friends` → tab "Permintaan masuk" → "Terima" → baris pindah ke "Teman".
3. Sebagai A, tombol di profil B sekarang "Sudah berteman".
   Alternatif: B klik "Tolak" → baris hilang, A bisa mengirim lagi ("Tambah teman" muncul lagi).

**H. Gabung komunitas & post di dalamnya**
`/communities` → klik komunitas → `/communities/[id]` → "Gabung" → tombol jadi "Keluar", anggota
+1, nama muncul di daftar anggota → tulis di composer komunitas → "Posting" → post muncul di
daftar post komunitas dan di feed utama dengan badge komunitas.

**I. Lihat profil**
`/feed` → klik nama atau avatar penulis → `/profile/[username]` → lihat identitas, statistik,
post miliknya, teman; bisa kirim pertemanan dari sini (status sama dengan 4.4).

---

## 6. Komponen UI yang perlu ada

| Komponen | Dipakai di | Catatan |
|---|---|---|
| App shell + navigasi | semua layar utama | 4 tujuan + indikator demo login |
| StudentAvatar | semua | inisial 1–2 huruf, ukuran kecil/besar |
| PostCard | feed, profil, komunitas | badge komunitas opsional, hapus opsional |
| LikeButton | PostCard, detail post | 2 state yang beda tanpa warna saja |
| PostComposer | feed, detail komunitas | counter char, dropdown komunitas (opsional) |
| CommentItem | detail post | avatar, nama, username, waktu, isi |
| CommentForm | detail post | counter 0/1000 |
| CommunityCard | `/communities` | nama, deskripsi, jumlah, status |
| CommunityHeader + MemberList | detail komunitas | badge Admin |
| FriendRow / FriendRequestActions | `/friends` | Terima/Tolak/Menunggu/Lihat profil |
| FriendSearch | `/friends` | input + hasil + tombol aksi |
| ProfileHeader + Stats | `/profile/[username]` | 5 angka, tombol pertemanan |
| EmptyState | semua daftar | ikon/ilustrasi bebas + 1 kalimat + (opsional) aksi |
| ConfirmDialog | hapus post | judul, penjelasan, "Hapus"/"Batal" |
| Form field + counter | composer, komentar | state normal, fokus, error, disabled |
| Badge | komunitas, Admin, "Diikuti" | bentuk teks pendek |
| Button | semua | primer/sekunder/disabled |
| Skeleton loader | feed, detail, profil | loading state |
| 404 view | semua rute | tautan balik |

---

## 7. State, teks, dan edge case

**Empty state (teks saran, boleh dirapikan desainer):**

| Tempat | Teks |
|---|---|
| Feed | "Belum ada postingan. Jadilah yang pertama menulis." |
| Komentar | "Belum ada komentar. Tulis komentar pertama." |
| Post di komunitas | "Belum ada postingan di komunitas ini." |
| Permintaan masuk | "Belum ada permintaan masuk." |
| Terkirim | "Belum ada permintaan terkirim." |
| Teman | "Belum ada teman. Cari mahasiswa di atas untuk mulai." |
| Hasil pencarian | "Tidak ada mahasiswa yang cocok." |
| Post di profil | "Belum ada postingan." |

**Validasi & error:**

- Post/komentar kosong atau hanya spasi → tombol disabled (bukan pesan error).
- Lewat batas 2000 (post) / 1000 (komentar) → counter menandai, tombol disabled.
- Gagal kirim (server/network) → pesan inline di dekat form: "Gagal menyimpan. Coba lagi." —
  isi form tidak hilang.
- Hapus post gagal → pesan singkat "Gagal menghapus.", post tetap tampil.
- Rute tidak ada → halaman 404.

**Waktu**: tampilkan relatif — "baru saja", "5 menit lalu", "2 jam lalu", "kemarin", lalu
tanggal ("17 Des 2026"). Waktu tersimpan `timestamptz`.

**Konten panjang**: post 2000 karakter = beberapa paragraf (harus tetap terbaca, jangan
terpotong di kartu detail); komentar 1000 karakter; username 3–30; `full_name` dan nama
komunitas bisa panjang → desain harus tahan nama panjang (ellipsis di kartu, wrap di header).

**Nilai nol**: statistik "0" tetap ditampilkan; jumlah like "0" boleh tampil sebagai ikon saja.

**Perbedaan hak**: tombol hapus hanya di post milik yang login. Tidak ada edit post. Tidak ada
hapus komentar, tidak ada batal request terkirim, tidak ada keluar/tolak pertemanan (semua di
luar MVP).

---

## 8. Data contoh (acuan seed — nama & isi nyata)

**Mahasiswa (12)** — `username` / `full_name` / `bio`:

| username | full_name | bio |
|---|---|---|
| `devante` | Devante El Asad | "Informatika UNSIA. Belajar backend dan PostgreSQL." |
| `aisyah_rahma` | Aisyah Rahma | "Mahasiswi LIPIA, bahasa Arab." |
| `bagas_pratama` | Bagas Pratama | "Belajar web dev, futsal tiap Sabtu." |
| `citra_lestari` | Citra Lestari | "Suka menulis dan berdiskusi." |
| `dimas_saputra` | Dimas Saputra | "Mahasiswa informatika, suka data." |
| `fatimah_zahra` | Fatimah Zahra | "Bahas Arab, pemula." |
| `galih_wicaksono` | Galih Wicaksono | "" (kosong — contoh bio kosong) |
| `hanif_abdurrahman` | Hanif Abdurrahman | "Organisasi dan kepemimpinan." |
| `intan_permata` | Intan Permata | "Futsal, dan suka koding." |
| `joko_susilo` | Joko Susilo | "Alumni yang suka karier." |
| `khansa_amira` | Khansa Amira | "Sastra Arab dan bahasa." |
| `lukman_hakim` | Lukman Hakim | "Tukang ngopi, belajar desain." |

Email: `<username>@unsia.ac.id` (atau `@lipia.ac.id` untuk 2 mahasiswa LIPIA) — tidak ditampilkan
di UI manapun.

**Komunitas (4)**:

| name | description | admin |
|---|---|---|
| Informatika | "Diskusi praktikum, tugas, dan proyek informatika." | devante |
| Bahasa Arab | "Belajar mufradat, nahwu, dan latihan terjemahan." | aisyah_rahma |
| Futsal Kampus | "Futsal tiap Sabtu sore di lapangan kampus." | bagas_pratama |
| Karier & Beasiswa | "Info beasiswa, magang, dan persiapan kerja." | joko_susilo |

**Contoh post (untuk mockup):**

1. devante, komunitas **Informatika** — "Tugas praktikum minggu ini temanya join antar tabel. Ada
   yang sudah selesai? Boleh tanya-tanya di komentar."
2. aisyah_rahma, tanpa komunitas — "Catatan: belajar mufradat 10 kata sehari lebih enak daripada
   kerjakan 70 kata sekali seminggu."
3. bagas_pratama, komunitas **Futsal Kampus** — "Jadi futsal Sabtu ini jam 15.00 ya, yang ikut
   tulis nama di komentar."
4. citra_lestari, tanpa komunitas — "Baru selesai baca artikel tentang menulis catatan yang
   rapi. Ternyata yang penting itu baca ulang, bukan nulisnya."
5. joko_susilo, komunitas **Karier & Beasiswa** — "Kata kakak kelasku, portofolio itu lebih
   penting dari IPK kalau mau melamar internship." (heading/post panjang boleh dari sini)
6. lukman_hakim, tanpa komunitas — contoh post panjang 3 paragraf untuk uji tata letak kartu.

**Contoh komentar** (di post 1): bagas_pratama "Aku sudah, tapi masih bingung LEFT JOIN.";
dimas_saputra "Sama, besok kita diskusikan di kelas."; devante "Oke, siap."

**Contoh relasi:** devante–bagas_pratama `accepted`, devante–citra_lestari `accepted`,
aisyah_rahma→devante `pending` (contoh permintaan masuk), dimas_saputra→devante `pending`.

---

## 9. Di luar MVP (tidak perlu didesain)

Auth sungguhan (password, register, verifikasi email), edit profil, upload foto/avatar/gambar
post, like komentar, emoji reaction, notifikasi, chat/DM, follow, bookmark, share, edit post,
hapus komentar, batal request, unfriend, buat komunitas dari UI, admin panel komunitas
(kick/ban), pencarian post, trending, dark mode requirement, halaman pengaturan.

## 10. Checklist hasil desain

Untuk setiap layar: versi HP (390) dan desktop (1280); state kosong, loading, error; state
tombol (normal/hover/fokus/disabled); teks Bahasa Indonesia dari dokumen ini. Minimal 7 layar
+ 404 di bagian 3. Arah visual bebas — tidak ada token warna/tipografi yang diwajibkan.

---

## 11. Catatan implementasi (18 Des 2026)

Bagian ini bukan brief desain, tapi catatan apa yang akhirnya dibangun dari referensi Stitch —
supaya selisih antara gambar dan kode bisa ditelusuri.

**Referensi & improvisasi.** 8 screenshot Google Stitch dari user
(`Workspace/references/campus_connect_reference`). Struktur layar, kartu feed, sidebar, dan rail
mengikuti referensi. Yang diimprovisasi: satu set token warna terang/gelap, tiga peran tipografi,
state tombol yang konsisten, focus ring, skeleton, dan empty/error state.

**Token warna** (`src/app/globals.css`, `:root` dan `.dark`):

| Peran | Terang | Gelap |
|---|---|---|
| `--canvas` (latar halaman) | `#f1f5f0` | `#0d1411` |
| `--surface` (kartu) | `#fcfdfb` | `#141e19` |
| `--ink` / `--ink-muted` | `#17241d` / `#53645a` | `#e3eee7` / `#9bb0a4` |
| `--primary` / `--on-primary` | `#00462a` / `#ffffff` | `#8fd3ae` / `#082017` |
| `--primary-soft` / `--primary-text` | `#dcebe1` / `#00462a` | `#1c3529` / `#a3ddbc` |
| `--danger` | `#b3261e` | `#ff9e93` |

Kontras teks normal terukur ≥ 4.5:1 di kedua tema (muted 6.2:1 di permukaan gelap, 6.1:1 di
terang). Avatar memakai 4 pasangan warna (hijau, rust, maroon, sage) dipilih dari `student_id`.

**Tipografi.** Instrument Sans (judul, 500–700), Plus Jakarta Sans (teks, 400–700), Red Hat Mono
(handle `@username`, angka statistik, counter). Dimuat lewat `next/font/google` (self-host saat
build, tanpa request ke Google saat runtime).

**Dark mode.** `<html class="dark">` + `@custom-variant dark`; bukan media query langsung, supaya
toggle bisa mengalahkan preferensi sistem. Script kecil di `<head>` membaca `localStorage`
(`cc-theme`) lalu `prefers-color-scheme` sebelum paint (tanpa kedip). Toggle ada di sidebar
desktop dan top bar HP; `color-scheme` ikut di-set supaya scrollbar/form native menyesuaikan.

**State & aksesibilitas.** Tombol: default, hover, `:active`, fokus (`:focus-visible` ring 2px),
disabled (isi redup, bukan transparan). Target sentuh ≥ 44px; bottom nav 4 tab di HP, sidebar di
`lg:`. Like memakai `aria-pressed`; form punya label; error/loading/404 punya teks Bahasa
Indonesia. Empty state selalu menjelaskan langkah berikutnya, bukan hanya "kosong".

**Mobile (18 Des).** Tab daftar teman (permintaan masuk / terkirim / teman) memakai ikon + angka
di bawah `sm` — label teks muncul lagi mulai `sm` — supaya tiga tab muat tanpa geser horizontal.
Top bar HP memakai satu tombol ikon akun (44px, `aria-haspopup`) yang membuka menu "Kelola profil"
dan "Ganti akun"; teks "Ganti akun" tetap ada di kartu akun sidebar desktop.

**Deviasi sadar dari brief.** (a) Statistik profil menampilkan 5 angka termasuk "Like diterima"
walau nol — brief mengizinkan; (b) pencarian komunitas ditambahkan meski tidak ada di brief awal
(murah, satu `ILIKE`); (c) `loading.tsx` hanya dipasang di route group feed — memasangnya di
segmen induk membuat halaman `notFound()` balas HTTP 200 (soft 404); (d) teks UI ditulis langsung
di komponen, bukan file `src/content/ui.ts`.
