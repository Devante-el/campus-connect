# Spec: rework UI Campus Connect mengikuti referensi Stitch baru (25 Des 2026)

Sumber kebenaran visual: `C:\Users\ASUS\Documents\Workspace\references\campus_connect_reference\stitch_campus_connect_social_network_ui\`
(14 layar `screen.png` + `code.html`, plus `campus_connect_design_system.md` dan `design_8c3d86.md`).
Proyek: `C:\Users\ASUS\Documents\Workspace\projects\campus-connect`.

## Sudah dikerjakan parent (JANGAN diedit agen)
- `src/app/globals.css` — token tema terang/gelap Material 3 referensi + alias proyek + kelas komponen
  (`.card`, `.rail-card`, `.sheet`, `.stripe`, `.grad-brand`, `.dot-accent`, `.pill-active`, `.btn`,
  `.btn-primary`, `.btn-secondary`, `.btn-grad`, `.btn-sm`, `.icon-btn`, `.field`, `.field-pill`,
  `.badge*`, `.chip*`, `.icon-tile`, `.avatar*`, `.avatar-tone-0..4`, `.nav-item`, `.nav-item-active`,
  `.dock-item`, `.dock-item-active`).
  `.stripe` tingginya `var(--stripe-h, 4px)`; untuk banner pakai class `[--stripe-h:5rem]`.
- `src/app/layout.tsx` — font: Instrument Sans (display), Plus Jakarta Sans (body), Red Hat Mono (mono).
  Tema tetap `data-theme` + `cc-theme` + default ikut sistem.

Kontrak token (pakai lewat kelas Tailwind yang sudah ada di @theme):
`canvas`, `surface` (kartu), `surface-2` (track/tone netral), `surface-3` (input/pil sekunder), `tile`
(tile komentar/statistik), `ink`, `ink-muted`, `line`, `line-strong`, `primary`, `primary-hover`,
`on-primary`, `primary-soft`, `primary-text`, `secondary`, `danger`, `danger-soft`, `focus`.
Di CSS inline gunakan `bg-[var(--surface-3)]`, `hover:bg-[var(--surface-hover)]`,
`bg-[var(--tile)]`, `text-[var(--primary-text)]`, dst. **Jangan pernah menulis hex/color literal atau
nilai warna arbitrary di file tsx/ts** — sloplint gagal. Jangan memakai kelas gradient Tailwind
(`bg-gradient-to-*`); pakai `.stripe`, `.grad-brand`, `.pill-active`, `.dot-accent`.
Radius eksplisit: kartu `rounded-[24px]` (via `.card`/`.sheet`), rail card `20px` (`.rail-card`),
tile/komentar `rounded-[16px]`, input teks `rounded-[14px]`, pil `rounded-full`.
Copy UI berbahasa Indonesia; istilah teknis/SQL tetap Inggris. Jangan ubah file DB/actions/queries/session.
Jangan jalankan `npm run build` / `npm run start` / lint global (parent yang verifikasi).
Boleh baca referensi `code.html` / `screen.png` (pakai vision_analyze) bila perlu.

## Pembagian file (hanya edit file milikmu)
- **Agen COMPONENTS**: `src/components/nav.tsx`, `shell.tsx`, `page-grid.tsx`, `post-card.tsx`,
  `rail.tsx`, `post-composer.tsx`, `comment-form.tsx`, `delete-post-button.tsx`, `empty-state.tsx`,
  `join-leave-button.tsx`, `avatar.tsx`, `icons.tsx`, `theme-toggle.tsx`, `friend-actions.tsx`,
  `community-look.ts` (boleh tambah helper tone).
  JANGAN edit `layout.tsx`, `globals.css`, file `src/app/**`.
- **Agen PAGES-CORE**: `src/app/(app)/(feed)/page.tsx`, `(feed)/loading.tsx`,
  `src/app/(app)/profile/[username]/page.tsx`, `src/app/(app)/posts/[post_id]/page.tsx`,
  `src/app/(app)/error.tsx`, `src/app/not-found.tsx`.
  JANGAN edit komponen/layout/css.
- **Agen PAGES-SOCIAL**: `src/app/(app)/friends/page.tsx`, `(app)/communities/page.tsx`,
  `(app)/communities/[id]/page.tsx`, `src/app/login/page.tsx`.
  JANGAN edit komponen/layout/css.

## Kontrak komponen (Agen COMPONENTS wajib mengikuti; agen PAGES memakai persis ini)
- `Avatar({ student: { student_id, full_name }, size?: "sm"|"md"|"lg", ring?: boolean })`:
  tone otomatis `student_id % 5` via kelas `avatar-tone-N`; `ring` = avatar-ring.
  Ukuran: sm 32px/11px, md 40px/13px, lg 68px/20px (font-display).
- `BrandMark({ size?: number })` (default 36): kotak `rounded-[12px] grad-brand shadow` berisi
  `Icon name="school"` putih. `Brand({ compact?: boolean })`: Link ke `/` berisi BrandMark + wordmark
  "Campus Connect" `font-display text-[17px] font-semibold text-ink` (compact: BrandMark 32).
- `Shell({ viewer, children })`: `<div className="flex min-h-dvh">` + skip link + `<SideNav viewer/>`
  + `<div className="flex min-w-0 flex-1 flex-col">` + `<MobileTopBar viewer/>` +
  `<main id="main" className="flex-1 px-4 pb-28 pt-4 lg:px-8 lg:py-6"><div className="flex w-full justify-center">{children}</div></main>`
  + `<BottomNav viewer/>`. Tanpa top bar global di desktop.
- `SideNav({ viewer })`: **PERSIS referensi — TIDAK ADA kotak/container sendiri**:
  `<aside className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col justify-between p-6 lg:flex">`
  (tanpa bg, border, radius, shadow, atau card; transparan langsung di kanvas).
  Atas: brand row (`px-2`) lalu `<nav aria-label="Navigasi utama" className="flex flex-col gap-1">`
  4 item memakai kelas `nav-item` + `nav-item-active` saat aktif (bukan kotak kartu terpisah; pill aktif
  = bg putih di terang / surface-high di gelap, border tipis, teks+ikon primary-text).
  Item: Feed `/` (home), Teman `/friends` (users), Komunitas `/communities` (group), Profil
  `/profile/${viewer.username}` (user); ikon 20, label 14.
  Bawah: kartu akun `rounded-[16px] border border-line bg-surface p-4 shadow-[var(--panel-shadow)] flex flex-col gap-3`:
  row Avatar viewer ring + col ("Masuk sebagai" 11px semibold ink-muted; nama 13px semibold truncate);
  row bawah `flex items-center gap-2`: Link `/login` `btn btn-secondary flex-1 text-primary-text`
  dengan Icon swap 15 + "Ganti akun", dan `<ThemeToggle />`.
- `MobileTopBar({ viewer })`: `<header className="sticky top-0 z-30 flex h-[60px] items-center justify-between gap-3 border-b border-line bg-surface px-4 lg:hidden">`;
  kiri `<Brand compact />`; kanan flex items-center gap-1.5: nama depan `hidden sm:inline font-body text-[12.5px] font-medium text-ink-muted`,
  Link `/login` `btn btn-secondary btn-sm px-3 text-primary-text` "Ganti akun", `<ThemeToggle />`.
  Tidak ada menu disclosure/hamburger.
- `BottomNav({ viewer })`: `<nav className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface px-2 pb-[env(safe-area-inset-bottom)] pt-1 lg:hidden">`
  inner `mx-auto grid max-w-md grid-cols-4 gap-1`; tiap Link `dock-item` (+ `dock-item-active`,
  `min-h-[52px]`), icon 20 + label 11, `aria-current="page"`.
- `PageGrid({ main, aside })`: `<div className="grid w-full max-w-[980px] grid-cols-12 items-start gap-8">`
  main `<div className="col-span-12 flex min-w-0 flex-col gap-5 xl:col-span-8">{main}</div>`
  aside `<aside className="hidden min-w-0 flex-col gap-5 xl:col-span-4 xl:flex">{aside}</aside>`.
- `PageHeader({ title, right })`: `<header className="flex items-center justify-between gap-3 px-1">`
  kiri: h1 `font-display text-[22px] font-semibold leading-tight tracking-[-0.01em] text-ink` + `<span className="dot-accent" aria-hidden="true" />`;
  kanan `right`.
- `PostCard({ post, viewerId, embedded?: boolean })`:
  embedded=true → `<article className="flex flex-col gap-4 border-t border-line px-5 py-5 sm:px-6">` (untuk sheet feed);
  default → `<article className="card flex flex-col gap-4 p-5 sm:p-6">`.
  Header flex items-start gap-3: Link profil + `<Avatar size="md">`; kolom flex-1 min-w-0:
  baris nama Link `text-[15px] font-semibold leading-tight text-ink hover:underline hover:underline-offset-2`
  + handle `hidden sm:inline font-mono text-[11.5px] text-ink-muted` inline; di bawah timestamp
  `font-mono text-[11px] text-ink-muted` (timeAgo). Kanan: bila ada komunitas Link badge `badge badge-soft`
  berisi community_name. (Hapus pindah ke footer.)
  Body `<p className="whitespace-pre-line text-[15px] leading-[1.6] text-ink">{post.content}</p>`.
  Footer `flex flex-wrap items-center gap-1.5 border-t border-line pt-3`:
  tombol like form (PERTAHANKAN hidden input & toggleLikeAction persis file lama) pakai
  `chip gap-1.5 ${post.liked ? "chip-on" : ""}` aria-pressed, Icon heart/heart-filled 16, count tabular-nums,
  label "Disukai"/"Suka". Link komentar `/posts/${id}` class `chip gap-1.5` (Icon comment 16, count,
  `<span className="hidden sm:inline">Lihat komentar</span>`). Bila own: `<div className="ml-auto"><DeletePostButton postId/></div>`.
- `DeletePostButton({ postId })`: pertahankan form + confirm; tombol `className="chip chip-danger gap-1.5"`
  aria-label "Hapus postingan", Icon trash 16 + `<span className="hidden sm:inline">Hapus</span>`.
- `RailTitle({ title, link? })`: h2 `font-display text-[15px] font-semibold leading-tight text-ink`;
  link kanan `font-body text-[12px] font-semibold text-primary-text hover:underline`.
- `CommunityRows({ communities })`: ul flex col; tiap Link `flex min-h-11 items-center gap-3 rounded-[12px] px-2 py-2 transition-colors hover:bg-surface-3`;
  kiri: nama 13.5px semibold ink + sub `text-[11.5px] text-ink-muted` "{member_count} anggota";
  kanan Icon chevron-right 16 ink-muted. Tanpa icon-tile.
- `IncomingRequestRows({ requests })`: list gap-3; tiap row flex items-center gap-3: Avatar md;
  col min-w-0 flex-1 (nama 13.5 semibold truncate, handle font-mono 11 muted); tombol "Terima"
  (form `respondFriendAction` hidden `requester_id` + `decision=accepted`, class `btn btn-primary btn-sm`).
  (Tolak tersedia di halaman /friends.)
- `SuggestionRows({ people })`: list flex col; tiap Link? row flex items-center gap-3 py-2: Avatar md,
  nama 13.5 semibold + handle mono 11 muted; `<AddFriendForm targetId compact label="Tambah" />`.
- `AddFriendForm({ targetId, compact?, label? })`: tombol `btn btn-secondary` (+ `btn-sm` saat compact),
  teks `label ?? "Tambah teman"`. `RespondForms` & `ProfileFriendAction`: pertahankan logika status lama,
  gaya pakai btn-primary / btn-secondary / btn-sm.
- `PostComposer({ viewer, communities?, lockedCommunity?, embedded? })`:
  embedded → `<form className="flex flex-col gap-3">`; default → `<form className="card flex flex-col gap-3 p-5 sm:p-6">`.
  Isi: error alert `text-[13px] font-medium text-danger`; baris utama flex items-start gap-3:
  kiri (hidden sm:block relative) `<Avatar student={viewer}/>` + garis thread vertical
  `absolute left-1/2 top-11 bottom-0 w-1 -translate-x-1/2 rounded-full bg-line`;
  kanan flex-1 min-w-0: baris atas flex justify-between: nama viewer `text-[13px] font-semibold text-ink`
  dan counter `font-mono text-[11px]` (danger saat >2000, else ink-muted) "{content.length}/2000";
  textarea (id post-content, rows 3) `field min-h-[92px] resize-none rounded-[14px]`,
  placeholder locked ? `Tulis sesuatu di ${lockedCommunity.name}…` : "Mulai thread baru…".
  Footer `mt-1 flex flex-wrap items-center justify-between gap-3`:
  kiri: locked ? `<span className="badge badge-soft gap-1.5"><Icon name="lock" size={13}/>Komunitas: {name}</span>`
  : hidden input + select name="community_id" `field field-pill h-11 w-auto max-w-[210px] py-0 pr-8 text-[12.5px] font-semibold`
  opsi "Tanpa komunitas" + communities;
  kanan `<ComposerSubmit disabled={emptyContent || tooLong} />`: `btn btn-grad` (44px), teks "Posting" /
  "Mengirim...". Disabled={disabled || pending}. Pertahankan logika submit/createPostAction lama.
- `CommentForm({ postId, viewer })` (viewer: { student_id, full_name }): flex items-start gap-3;
  kiri `<Avatar student={viewer} size="md" />` (hidden sm:inline-flex); kanan flex-1 min-w-0:
  textarea (id comment-content rows 2) `field min-h-[72px] resize-none rounded-[16px]` placeholder "Tulis komentar...";
  error; footer mt-2 flex items-center justify-between gap-3: counter `font-mono text-[11px]` "{n}/1000";
  submit `btn btn-primary btn-sm` (min-h-11) "Kirim komentar"/"Mengirim...".
- `JoinLeaveButton({ communityId, joined, compact?, inverted? })`: joined → `btn btn-secondary`,
  belum → `btn btn-primary`; compact → tambah `btn-sm`; pertahankan form action & hidden input lama.
- `EmptyState`, `ThemeToggle`: pertahankan API & perilaku; ThemeToggle pakai `className="icon-btn"`
  aria-label "Ganti tema terang atau gelap"; EmptyState pakai `.card p-7 text-center` dengan icon-tile,
  judul `font-display text-[20px] font-semibold`, body `text-[13.5px] leading-relaxed text-ink-muted`.
- `icons.tsx`: TAMBAH ikon `school` (graduation cap) dan `arrow-right`; pertahankan semua ikon lama.
- `community-look.ts`: `communityIcon` tetap; boleh tambah `communityToneClass(communityId)` yang
  mengembalikan salah satu string literal `"bg-[var(--av-0-bg)] text-[var(--av-0-fg)]"` dst (0..3)
  sehingga kelas ter-scan Tailwind.

## Spesifikasi halaman
### PAGES-CORE
**Feed (`(app)/(feed)/page.tsx`)**
- PageHeader title "Untuk Kamu", right `<span className="font-mono text-[11px] text-ink-muted">@{viewer.username}</span>`.
- Satu sheet: `<div className="sheet">` + `<span className="stripe" aria-hidden="true" />` +
  `<PostComposer viewer communities embedded />` + daftar post.
  Post dibungkus `<section aria-label="Postingan terbaru" className="flex flex-col">` (PostCard embedded).
  Kosong → bungkus EmptyState dalam `<div className="p-5 sm:p-6">`.
- Load more: `<div className="flex flex-col items-center gap-2 pt-2">` Link `className="btn btn-secondary"` + p `font-mono text-[11px] text-ink-muted`.
- Aside: dua `<section className="rail-card p-5">` (Komunitas + RailTitle link "Lihat semua" + CommunityRows;
  Permintaan teman + RailTitle link "Kelola" + IncomingRequestRows slice(0,3) / teks kosong `text-[13px] text-ink-muted`).
**Loading**: skeleton max-w-[980px] grid 12; kolom utama h-8 w-40 rounded-full + sheet skeleton, dst;
`sr-only role=status` tetap.
**Error & NotFound**: kartu `card` p-6/7 text-center; code 404 `font-mono text-[11px] text-ink-muted`;
h1 `font-display text-[26px] font-semibold leading-tight text-ink`; tombol btn-primary.
**Profil (`profile/[username]/page.tsx`)**
- Tanpa PageHeader. `<section className="card overflow-hidden" aria-labelledby="profile-name">`:
  banner `<span className="stripe [--stripe-h:4rem] sm:[--stripe-h:5rem]" aria-hidden="true" />`,
  body `p-4 sm:p-6`: row flex items-center gap-4 sm:items-start:
  `<Avatar student size="lg" ring />`; kolom flex-1: h1 `font-display text-[25px] sm:text-[28px] font-semibold leading-tight tracking-[-0.02em] text-ink`
  + badge badge-soft "Profilmu" bila self; handle `font-mono text-[12px] text-ink-muted`; tombol
  ProfileFriendAction bila !isSelf (shrink-0).
  Bio `mt-4 whitespace-pre-line text-[14px] leading-relaxed text-ink`; meta gabung `mt-3 flex items-center gap-1.5 text-[12px] text-ink-muted` + Icon calendar 14.
  Divider `mt-4 border-t border-line pt-4`; dl grid grid-cols-3 sm:grid-cols-5 gap-2;
  tiap item `<div className="flex flex-col rounded-[16px] bg-[var(--tile)] px-3 py-2.5">`
  dt order-2 `text-[11px] leading-snug text-ink-muted`, dd order-1 `font-display text-[19px] font-semibold leading-none tabular-nums text-ink`.
- Section postingan: header `px-1` h2 `font-display text-[16px] font-semibold text-ink` + "(n)" muted;
  PostCard standalone dengan `<div className="flex flex-col gap-4">`; kosong → EmptyState.
- Aside: rail-card p-5 "Teman (n)" + rows (Avatar md, nama 13.5 semibold, handle mono 11 muted, Link hover:bg-surface-3 rounded-[12px]);
  rail-card p-5 "Komunitas" + RailTitle link "Jelajahi" + rows dengan `<span className={`icon-tile size-9 ${communityToneClass(id)}`}><Icon name={communityIcon(id)} size={16}/></span>`,
  nama 13.5 semibold, badge "Admin" bila admin. Kosong → teks muted.
**Post detail (`posts/[post_id]/page.tsx`)**
- Header hanya back link (tanpa h1): Link `/` `inline-flex min-h-11 items-center gap-2 rounded-full px-1 text-[12.5px] font-medium text-ink-muted hover:text-ink`, Icon arrow-left 16, "Kembali ke feed".
- `<PostCard post viewerId />` standalone; lalu kartu komentar `<section className="card p-5 sm:p-6" aria-labelledby="komentar-title">`:
  h2 `font-display text-[17px] font-semibold text-ink` "Komentar " + span count `font-body text-[12px] font-medium text-ink-muted`.
  Kosong → p muted; ada → `<ul className="mt-4 flex flex-col gap-3">`; tiap li
  `flex items-start gap-3 rounded-[16px] bg-[var(--tile)] p-4`: Link avatar `inline-flex size-11 items-center justify-center rounded-full` + Avatar sm;
  div min-w-0 flex-1: meta flex flex-wrap items-baseline gap-x-2: nama Link `inline-flex min-h-6 items-center text-[13.5px] font-semibold text-ink hover:underline`, handle `font-mono text-[11px] text-ink-muted`, waktu `font-mono text-[11px] text-ink-muted`;
  p `mt-1 whitespace-pre-line text-[13.5px] leading-relaxed text-ink`.
  Form wrapper `mt-5`: `<CommentForm postId={post.post_id} viewer={{ student_id: viewer.student_id, full_name: viewer.full_name }} />`.
- Aside author: rail-card p-5, h2 `font-display text-[15px] font-semibold` "Tentang penulis", row Avatar md + nama + handle mono, bio muted, Link btn btn-secondary w-full mt-4 "Lihat profil".

### PAGES-SOCIAL
**Friends (`friends/page.tsx`)**
- PageHeader "Teman" + @handle mono. Pertahankan logika q/tab/searchStudents.
- Search card: `card overflow-hidden` + stripe + body `p-4 sm:p-5 flex flex-col gap-3`;
  h2 "Cari mahasiswa" `text-[13.5px] font-semibold`; form GET flex items-center gap-2:
  hidden tab, label sr-only, wrapper `relative min-w-0 flex-1` dengan Icon search absolute left-3.5 centered muted;
  input `field field-pill pl-10`; tombol submit `btn btn-primary w-11 shrink-0 px-0` aria-label "Cari" berisi Icon search 18.
  Hasil (q) `mt-4 border-t border-line pt-4`: header flex justify-between: "Hasil untuk “q”" 13.5 semibold;
  clear link 12px semibold primary-text min-h-11 flex items-center; list divide-y divide-line; row flex
  items-center gap-3 py-3: Avatar md, nama/handle, SearchAction badges/tombol tetap.
- Tab pills (di luar kartu): `<div className="flex flex-wrap items-center gap-2 px-1" role="navigation" aria-label="Jenis daftar">`;
  tiap Link `inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-[12.5px] font-semibold transition-colors`
  + active `pill-active shadow-[var(--panel-shadow)]` / inactive `bg-[var(--surface-3)] text-ink-muted hover:bg-[var(--surface-hover)] hover:text-ink`;
  Icon 16, label (span hidden xs? tetap tampil; boleh `hidden sm:inline` + aria-label sudah lengkap), count.
- List card `card p-4 sm:p-5`: empty text muted; ul divide-y divide-line; row flex items-center gap-3 py-3
  dengan Avatar md, nama 14 semibold (Link min-h-6), handle mono 11 muted, waktu mono 11 muted,
  aksi: RespondForms compact / badge badge-neutral "Menunggu" / Link "Lihat profil" btn btn-secondary btn-sm.
- Aside rail-card p-5 "Kenali mahasiswa" + SuggestionRows.
**Communities (`communities/page.tsx`)**
- PageHeader "Daftar Komunitas" + @handle mono.
- Search/filter card: card overflow-hidden + stripe + body p-4 sm:p-5 flex flex-col gap-4;
  form GET flex gap-2: relative flex-1 Icon search left + input field field-pill pl-10 placeholder "Cari komunitas kampus…";
  submit `btn btn-primary w-11 px-0 shrink-0` aria-label "Cari" Icon search 18 (hidden filter input dipertahankan).
  filter row flex flex-wrap gap-2: Link Semua (count) / Diikuti (count) — aktif `pill-active` + min-h-11 rounded-full px-4 text-[12.5px] font-semibold; nonaktif bg-surface-3 muted hover;
  clear link bila q.
- Daftar `flex flex-col gap-4`; article `card flex flex-col gap-4 p-5 sm:p-6`:
  header flex items-start justify-between gap-3: kiri flex items-center gap-3:
  `<span className={`grid size-11 shrink-0 place-items-center rounded-full ${communityToneClass(c.community_id)}`}><Icon name={communityIcon(id)} size={21}/></span>`;
  div min-w-0: row flex wrap items-center gap-2: h2 `font-display text-[18px] font-semibold leading-tight text-ink` Link;
  badge badge-soft "Diikuti" bila joined; meta `text-[11.5px] text-ink-muted` "{member_count} anggota • Admin @{admin_username}" (tanpa Admin kalau null).
  p `text-[14px] leading-relaxed text-ink-muted`.
  footer `flex items-center justify-between gap-2 border-t border-line pt-4`:
  Link "Buka komunitas" `inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[var(--surface-3)] px-4 text-[12.5px] font-semibold text-ink hover:bg-[var(--surface-hover)]` + Icon arrow-right 16;
  `<JoinLeaveButton communityId joined compact />`.
  Kosong → EmptyState + Link btn-secondary "Lihat semua komunitas".
- Aside rail-card p-5 "Komunitas diikuti" RailTitle link "Jelajahi" + CommunityRows / teks kosong.
**Community detail (`communities/[id]/page.tsx`)**
- Back link `/communities`: `inline-flex min-h-11 items-center gap-2 rounded-full px-1 text-[12.5px] font-medium text-ink-muted hover:text-ink` + Icon arrow-left 16, "Semua komunitas".
- Hero card `card overflow-hidden` + banner `<span className="stripe [--stripe-h:5rem] sm:[--stripe-h:6rem]" aria-hidden="true" />`;
  body p-4 sm:p-6 flex flex-col gap-4:
  row flex flex-wrap items-start justify-between gap-3: kiri flex items-start gap-3:
  `<span className={`grid size-14 shrink-0 place-items-center rounded-full ${communityToneClass(id)}`}><Icon name={communityIcon(id)} size={26}/></span>`;
  div: title row flex wrap items-center gap-2: h1 `font-display text-[23px] sm:text-[26px] font-semibold leading-tight tracking-[-0.02em]` + badge badge-soft "Anggota" bila joined;
  p `mt-1 text-[12px] text-ink-muted` "{member_count} anggota • Admin @{admin_username}";
  kanan `<JoinLeaveButton communityId joined />` (tanpa inverted).
  p deskripsi `text-[14px] leading-relaxed text-ink`.
- Composer: joined → `<PostComposer viewer lockedCommunity={{ community_id, name }} />`; belum → `<p className="card p-5 text-[13.5px] leading-relaxed text-ink-muted">Gabung dulu ke komunitas ini untuk mulai menulis postingan di sini.</p>`.
- Posts: kosong → EmptyState; ada → `<section aria-label="Postingan komunitas" className="flex flex-col gap-4">` PostCard standalone.
- Aside: kartu `card p-5` h2 `font-display text-[15px] font-semibold` "Anggota " + span count muted; list mt-2:
  Link `flex min-h-11 items-center gap-3 rounded-[12px] px-2 py-1.5 hover:bg-surface-3`: Avatar md,
  col flex-1 (nama 13.5 semibold truncate; handle mono 11 muted), badge badge-soft "Admin" bila admin.
**Login (`src/app/login/page.tsx`)**
- `<main className="relative flex min-h-dvh flex-col items-center justify-center px-4 py-10">`;
  ThemeToggle absolute right-4 top-4 (bungkus div absolute).
  Konten `w-full max-w-[620px]`: brand di tengah atas `mb-5 flex justify-center` `<Brand />`;
  `<section className="card overflow-hidden" aria-labelledby="login-title">` + stripe +
  body `p-5 sm:p-8`:
  h1 id `font-display text-[26px] sm:text-[30px] font-semibold leading-tight tracking-[-0.02em] text-ink` "Pilih akun";
  p `mt-2 text-[13.5px] leading-relaxed text-ink-muted` teks lama;
  notice viewer `mt-4 rounded-[14px] bg-primary-soft px-4 py-3 text-[12.5px] leading-relaxed text-primary-text` (nama semibold);
  grid `mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2`; tiap form → button submit
  `flex w-full items-center gap-3 rounded-[16px] border p-3 text-left transition-colors`
  + aktif(viewer?.student_id === student.student_id): `border-[var(--primary)] bg-[var(--primary-soft)]`
    (plus badge "Aktif" `badge badge-soft ml-1`?)
  + nonaktif: `border-line bg-[var(--surface-3)] hover:bg-[var(--surface-hover)]`;
  Avatar md; teks min-w-0 flex-1: baris nama `flex items-center gap-1.5`: span `truncate text-[13.5px] font-semibold text-ink`, badge Aktif bila aktif;
  handle `block truncate font-mono text-[11px] text-ink-muted`; bio `mt-0.5 block truncate text-[12px] text-ink-muted`;
  Icon chevron-right 18 muted shrink-0.
  Pastikan nama dan bio tidak terpotong aneh di 2 kolom (min-w-0 + truncate sudah).
  Footer `mt-5 text-center font-mono text-[11px] text-ink-muted` teks lama.

## Kriteria selesai tiap agen
- Semua file milikmu terupdate; tidak ada import/kelas lama yang sudah dihapus (`bg-primary-soft` lama masih valid,
  tetapi prefer kelas/token baru di atas; `font-display`/`font-sans`/`font-mono` valid).
- Tidak ada warna hex/rgb literal atau `bg-gradient-to-*` di file tsx/ts.
- Tidak ada target interaktif di bawah 44px pada layout utama (mobile); jangan menghapus aria-label/label sr-only.
- Jangan mengubah logika server action, query, validasi, hidden input names, atau struktur data.
- Laporkan ringkas: file yang diubah + keputusan penting + hal yang belum.
