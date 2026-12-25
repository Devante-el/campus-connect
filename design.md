# Campus Connect — Design Brief

Fitur dan user flow untuk pembuatan referensi desain UI.
Status: implementasi arah v3 (25 Des 2026) dari set Stitch baru `Workspace/references/campus_connect_reference`; brief layar & alur tetap di bawah.
Last updated: 2026-12-25

Dokumen ini menjawab: **layar apa saja yang ada, isinya apa, aksinya apa, state-nya apa, dan
alurnya bagaimana.** Arah visual (warna, tipografi, bentuk, ikon, suasana) sepenuhnya keputusan
desainer — tidak ditentukan di sini.

Berkas terkait: `PRD.md` (scope & data model), `db/schema.sql` (tabel & constraint).


## 0x. Arah desain v3 (25 Des 2026) — referensi Stitch baru (menggantikan v2)

Sumber: `C:\Users\ASUS\Documents\Workspace\references\campus_connect_reference\stitch_campus_connect_social_network_ui\`
(14 layar: `feed_utama_post`, `feed_utama_post_dark`, `feed_utama_post_mobile`, `detail_post`,
`detail_post_dark`, `detail_post_mobile`, `profil*`, `teman*`, `komunitas*`, `detail_komunitas_informatika*`,
`pilih_akun_demo_login*`; tiap layar punya `code.html` + `screen.png`; token di
`campus_connect_design_system.md`, catatan di `design_8c3d86.md`). User minta desain dibuat seperti
referensi ini, dengan catatan tegas: **sidebar harus persis referensi dan tidak punya kotak container
sendiri** — menempel transparan di kanvas, seperti `code.html` (aside `w-60 p-6`, tanpa bg/border/shadow).

**Design Read:** aplikasi sosial kampus dua tema (terang lavendel sebagai tampilan referensi utama,
gelap navy sebagai pasangan), kartu putih/gelap radius besar dengan pita gradien indigo→magenta di
puncak kartu pada referensi (diimplementasikan indigo→violet, lihat catatan gradien di bawah), pil
untuk semua aksi/badge, sans geometris (Instrument Sans) untuk judul & nama, Plus Jakarta Sans untuk
body, Red Hat Mono untuk handle/timestamp/counter.

### Pemetaan panel (referensi → Campus Connect)
| Wilayah referensi | Di Campus Connect |
| --- | --- |
| Sidebar `w-60 p-6` transparan: brand tile gradien + "Campus Connect", 4 nav item (aktif pill putih/gelap), kartu akun bawah (avatar ring, "Masuk sebagai", nama, pill "Ganti akun") | `SideNav`: struktur sama, tanpa container box; toggle tema kecil ditambahkan di baris bawah kartu akun (fitur yang diminta user 17 Des) |
| Top bar HP 60px: brand + nama depan + "Ganti akun"; bottom nav bar penuh 4 item, pill aktif lavender | `MobileTopBar` (tanpa menu hamburger) + `BottomNav` grid 4 kolom; toggle tema ikon di kanan top bar |
| Feed sheet tunggal berstripe: composer + divider + daftar post | `sheet` di `/`: stripe, `PostComposer embedded`, `PostCard embedded` dipisah garis; sidebar kanan 2 rail-card (Komunitas, Permintaan teman) |
| Kartu post: avatar lingkaran berwarna, nama + @handle mono + waktu mono, badge komunitas lavender, pill suka/komentar, Hapus merah di kanan | `PostCard`: 5 tone avatar dari `student_id % 5`, badge pill, chip suka (`chip-on` saat disukai) + "Lihat komentar", delete `chip-danger` |
| Profil: banner gradien tinggi, avatar ring gradien, nama 28px + badge, bio, meta, divider, 5 stat tile lavender | Kartu profil di `/profile/[username]` + daftar Postingan; rail kanan Teman & Komunitas |
| Komunitas: kartu ikon lingkaran berwarna, judul 18px, badge Diikuti, meta anggota/admin, deskripsi, footer "Buka komunitas →" + Keluar | `/communities`; hero detail komunitas: banner 80–96px, ikon 56px tone, judul 23–26px, badge Anggota, tombol Gabung/Keluar |
| Login: panel tengah 620px berstripe, brand di atas, grid 2 kolom akun lavender | `/login`: akun aktif ditandai border primary + bg primary-soft + badge "Aktif"; ThemeToggle kanan atas |
| Search/filter card berstripe: input pill dengan ikon + baris filter pill aktif gradien | `/friends` & `/communities` |
| Komentar: kartu terpisah, tiap komentar tile lavender/gelap, form dengan avatar + textarea + counter mono | `/posts/[post_id]` |

### Token (sumber sebenarnya `src/app/globals.css`)
- **Terang:** background `#FBF8FF`, cards `#FFFFFF`, container `#EEEDF7`, low `#F4F2FD`, high `#E8E7F1`,
  highest `#E3E1EC`, variant `#E3E0F4`, on-surface `#1A1B22`, on-surface-variant `#464555`, outline `#777587`,
  outline-variant `#C7C4D8`, primary `#3525CD`, on-primary `#FFFFFF`, primary-container `#4F46E5`,
  secondary `#B5005D`, secondary-container `#DA2676`, tertiary `#7E3000`, error `#BA1A1A`.
- **Gelap:** background `#12131A`, cards `#1A1B22`, container `#1E1F26`, high `#292931`, highest `#33343C`,
  lowest `#0D0E15`, on-surface `#E3E1EC`, on-surface-variant `#C7C4D8`, outline `#918FA1`,
  outline-variant `#464555`, primary `#C3C0FF`, on-primary `#1D00A5`, primary-container `#4F46E5`,
  secondary `#FFB1C7`, secondary-container `#BE0062`, tertiary `#FFB695`, error `#FFB4AB`.
- **Gradien implementasi (25 Des):** referensi memakai indigo→magenta (`#3525CD → #4F46E5 → #DA2676`
  terang; `#4F46E5 → #BE0062` gelap). Gate `sloplint` 2a melarang gradien ungu→pink, jadi gradien pita,
  dot, tile brand, dan tombol aksi disetel ke satu keluarga indigo–violet:
  terang `#3525CD → #4F46E5 → #7C6CF2` (pita/dot/tile) dan aksi `#3525CD → #4F46E5 → #4F46E5`;
  gelap `#4F46E5 → #6D5DF6 → #9A8CFF` dan aksi `#4F46E5 → #5B4CE6 → #5B4CE6`; teks aksi `#FBFAFF`.
  Token pink referensi tetap ada (`--secondary #B5005D`, `--secondary-container #DA2676` terang;
  `--secondary #FFB1C7`, `--secondary-container #BE0062` gelap) untuk aksen/ikon, tidak dipakai di gradien.
  Avatar 5 tone: indigo, lavender, blue-violet, brown, crimson (token `--av-0..4`).
- **Implementasi & verifikasi (25 Des 2026):** seluruh komponen dan halaman ditulis ulang mengikuti
  kontrak `design/refactor-ui-spec.md`. Sidebar `SideNav` adalah `<aside>` transparan 240px
  (`background rgba(0,0,0,0)`, border 0, radius 0, shadow none) dengan item nav aktif pill dan kartu
  akun bawah; tidak ada kotak container sidebar. `PostComposer embedded` memakai padding `px-5 py-5
  sm:px-6` di dalam sheet feed sehingga counter/`Posting` sejajar padding kartu. `npx tsc --noEmit`
  dan `npm run lint` bersih; `npm run build` sukses (7/7 rute); `sloplint` clean 27 file; tidak ada
  horizontal overflow di 1280px maupun 390px untuk `/`, `/friends`, `/communities`, `/communities/1`,
  `/profile/devante`, `/posts/1`; bottom nav HP 390×57 dengan 4 item 91×52. Screenshot:
  `design/review-v3/` (terang/gelap desktop 1280 + HP 390).
- **Tipografi:** Instrument Sans 500–700 (brand, judul halaman 22px, nama, angka statistik),
  Plus Jakarta Sans 400–700 (body/label), Red Hat Mono 400–500 (handle, timestamp, counter).
- **Bentuk:** kartu 24px, rail card 20px, tile/komentar 16px, input 14px, semua tombol/badge/chip pill;
  garis hairline `outline-variant` dengan opacity; shadow sangat halus (terang) / nyaris rata (gelap).
- **Tema:** tetap atribut `data-theme` + localStorage `cc-theme`, default ikut sistem. Toggle ada di
  kartu akun sidebar (desktop), top bar HP, login, dan halaman error 404.

### Catatan keputusan yang disengaja
- Sidebar **tanpa kotak container**: tidak ada `background`, `border`, `radius`, `shadow`, atau card
  pembungkus pada `<aside>`; pill hanya pada item aktif dan kartu akun (sesuai `code.html` referensi).
- Bottom nav HP berupa bar penuh (bukan floating dock kaca) mengikuti referensi v3; dock v2 dihapus.
- Copy/angka/nama placeholder Stitch tidak dibawa; data nyata dari seed PostgreSQL dipakai.
- Batch spam ikon/dot tambahan tidak ditambahkan; gradien hanya pada stripe, tile brand, tombol aksi,
  tab aktif, dan dot penanda judul halaman.
- Font v2 (Inter) diganti mengikuti design system referensi v3 (Instrument Sans + Plus Jakarta Sans + Red Hat Mono).

---

## 0. Arah desain v2 (24 Des 2026) — referensi pin Pinterest (arsip, digantikan v3)

Referensi: https://id.pinterest.com/pin/4574037118044988/ (konsep "Casino Social App", dua layar: gelap dan
terang). Salinan gambar: `design/reference-pin/pin-4574037118044988.jpg`. Pin milik orang lain adalah
referensi **struktur dan bahasa visual**, bukan spec: nama, angka, copy, dan konten kasino tidak dibawa.

**Design Read:** aplikasi sosial kampus untuk mahasiswa, bahasa visual editorial gelap (serif display +
permukaan gelap berlapis + satu aksen hangat), dial ENERGY 2 / RHYTHM 2 / MOTION 1.

### Pemetaan panel (wilayah referensi → fungsi Campus Connect)

| Wilayah referensi | Di Campus Connect |
| --- | --- |
| Header brand: logo sparkle gradient + wordmark serif + ikon kanan | Sidebar desktop dan top bar HP: spark gradient + "Campus Connect" serif, toggle tema, menu akun |
| Rail avatar "Your Casino's" dengan dot hijau online | Tidak disalin: aplikasi tidak punya data presence, jadi tidak ada dot hijau palsu. Rel kanan tetap memakai data nyata (komunitas, permintaan teman, saran teman) |
| Kartu live full-bleed dengan badge LIVE oranye | Kartu post solid tanpa foto (aplikasi tidak punya unggah gambar): nama penulis serif, badge komunitas netral, chip like/komentar |
| Floating glass dock bulat | Bottom nav HP: dock kaca mengambang, 4 tujuan, label kecil, penanda aktif pill amber |
| Dark glass sheet profil: nama serif besar, @handle, statistik angka besar, chip | Header profil: avatar cincin gradient, nama serif besar, @username, baris statistik angka serif, bio; kartu tema terang memakai lembar terang |
| Pill "Edit Profile" hitam (di layar terang) | Tombol primer pill: amber di gelap, hitam di terang. Tombol sekunder tetap 14px bergaris supaya bentuk tidak seragam |
| Sparkle 4 sudut gradient | Tanda merek (satu-satunya glow) + dot gradient penanda halaman aktif di nav |
| Badge tanggal biru, label micro-caps, glass di banyak elemen | Tidak disalin: tidak ada biru tambahan, label memakai sans kalimat biasa (bukan caps bertracking), kaca hanya di dock |

### Token (sumber sebenarnya di `src/app/globals.css`)

- **Gelap (tampilan utama referensi):** canvas `#0B0B0D`, surface `#151518`, surface-2 `#1E1E22`,
  surface-3 `#101013`, ink `#F2F2EF`, ink-muted `#A3A3AB`, line `#2A2A30`, line-strong `#74747F`,
  primary (amber) `#F2C879` dengan on-primary `#1A1405`, primary-soft `#2C2517`, danger `#FF9B8F`.
- **Terang:** canvas `#EBECEE` (abu, bukan putih), surface `#F8F8F7`, surface-2 `#E2E4E7`,
  surface-3 `#F2F2F1`, ink `#131415`, ink-muted `#565A63`, line `#D6D9DD`, line-strong `#7B818B`,
  primary `#17181B` (pill hitam) dengan on-primary `#F7F7F5`, primary-soft `#E3E5E8`.
- **Aksen gradient** (hanya spark merek, dot aktif nav, cincin avatar profil): `#FFD27A` → `#FF9A4D` → `#FF5A2B`
  (keluarga hangat yang sama dengan amber primer; lilac-pink dari referensi dihindari karena aturan 2a melarang gradient ungu-ke-pink).
- **Tema:** atribut `data-theme="dark"` di `<html>`; token gelap ada di `:root[data-theme="dark"]`.
- **Tipografi:** Inter (judul halaman, brand sidebar, nama penulis, nama profil, angka statistik; bobot 600,
  tracking -0.025em) menggantikan Instrument Serif sesuai contoh user 24 Des (gambar "Oliver Bennet", sans
  neo-grotesque) + Plus Jakarta Sans (teks UI, handle, label). Mono dihapus.
- **Bentuk:** kartu 24px, header komunitas 28px, field 16px, tombol primer & chip pill, tombol sekunder/quiet
  14px, ikon bulat 44px, badge pill. Satu bayangan halus di kartu; dock punya bayangan sendiri.
- **Kaca:** hanya dock bawah HP (`.glass-bar`: blur 22px + tint 68% gelap / 78% terang, fallback solid lewat
  `@supports`). Sidebar, kartu, top bar HP, dan panel menu solid.
- **Motion:** transisi hover/tekan saja (MOTION 1); semuanya berhenti pada `prefers-reduced-motion`.
- **Tema:** gelap adalah tampilan utama referensi, tetapi default tetap mengikuti sistem (permintaan user 17 Des)
  dengan toggle tersimpan di `cc-theme`.

### Catatan keputusan yang disengaja

- Label micro-caps bertracking dari referensi tidak disalin (hallmark #9); diganti sans 12–15px sentence case.
- Glow hanya pada spark merek, glass hanya pada dock, gradient hanya pada spark/dot aktif/cincin avatar profil.
- Warna status (coral/ok/info) dari konsep kasino tidak dipindahkan; badge hanya memakai token netral/soft/contrast
  untuk state nyata (Diikuti, Anggota, Admin, Menunggu).
- Tidak ada perubahan fitur, rute, data, atau brief layar bagian 1–10; perubahan hanya lapisan visual.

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
