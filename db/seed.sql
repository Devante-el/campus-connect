-- Campus Connect — data seed RESET LOKAL (12 mahasiswa, 4 komunitas, 30 post, ~40 komentar, like, pertemanan)
--
-- PERINGATAN: file ini DESTRUKTIF (TRUNCATE semua 7 tabel aplikasi). Hanya untuk reset lokal
-- lewat `npm run db:reset` (scripts/db-reset.mjs), atau manual dengan psql ke database lokal:
--   psql ".../campus_connect" -v ON_ERROR_STOP=1 -f db/seed.sql
-- Untuk Neon/remote yang sudah berisi akun asli, pakai `npm run db:seed` (db/seed-demo.sql).
--
-- Id dipatok eksplisit supaya relasi antar-tabel di bawah gampang dibaca.
-- Akibatnya sequence identity tidak ikut maju, jadi di akhir file di-setel ulang ke id maksimum.

TRUNCATE TABLE
  likes, comments, posts, friendships, community_members, communities, students
RESTART IDENTITY CASCADE;

-- 1. Mahasiswa (student_id 1..12)
INSERT INTO students (student_id, username, email, full_name, bio, created_at) VALUES
  (1,  'devante',         'devante@unsia.ac.id',  'Devante El Asad',     'Informatika UNSIA. Belajar backend dan PostgreSQL.', now() - interval '120 days'),
  (2,  'aisyah_rahma',    'aisyah@lipia.ac.id',   'Aisyah Rahma',        'Mahasiswa LIPIA, bahasa Arab.',                      now() - interval '110 days'),
  (3,  'bagas_pratama',   'bagas@unsia.ac.id',    'Bagas Pratama',       'Belajar web dev, futsal tiap Sabtu.',                now() - interval '105 days'),
  (4,  'citra_lestari',   'citra@unsia.ac.id',    'Citra Lestari',       'Suka menulis dan berdiskusi.',                       now() - interval '100 days'),
  (5,  'dimas_saputra',   'dimas@unsia.ac.id',    'Dimas Saputra',       'Mahasiswa informatika, suka data.',                  now() - interval '95 days'),
  (6,  'fatimah_zahra',   'fatimah@lipia.ac.id',  'Fatimah Zahra',       'Bahasa Arab, pemula.',                               now() - interval '90 days'),
  (7,  'galih_wicaksono', 'galih@unsia.ac.id',    'Galih Wicaksono',     NULL,                                                 now() - interval '85 days'),
  (8,  'hanif_abdurrahman','hanif@unsia.ac.id',   'Hanif Abdurrahman',   'Organisasi dan kepemimpinan.',                       now() - interval '80 days'),
  (9,  'intan_permata',   'intan@unsia.ac.id',    'Intan Permata',       'Futsal, dan suka koding.',                           now() - interval '75 days'),
  (10, 'joko_susilo',     'joko@unsia.ac.id',     'Joko Susilo',         'Alumni yang suka karier.',                           now() - interval '70 days'),
  (11, 'khansa_amira',    'khansa@lipia.ac.id',   'Khansa Amira',        'Sastra Arab dan bahasa.',                            now() - interval '65 days'),
  (12, 'lukman_hakim',    'lukman@unsia.ac.id',   'Lukman Hakim',        'Tukang ngopi, belajar desain.',                      now() - interval '60 days');

-- 2. Komunitas (community_id 1..4)
INSERT INTO communities (community_id, name, description, created_by, created_at) VALUES
  (1, 'Informatika',      'Diskusi praktikum, tugas, dan proyek informatika.',  1,  now() - interval '60 days'),
  (2, 'Bahasa Arab',      'Belajar mufradat, nahwu, dan latihan terjemahan.',    2,  now() - interval '55 days'),
  (3, 'Futsal Kampus',    'Futsal tiap Sabtu sore di lapangan kampus.',          3,  now() - interval '50 days'),
  (4, 'Karier & Beasiswa','Info beasiswa, magang, dan persiapan kerja.',         10, now() - interval '45 days');

-- 3. Keanggotaan komunitas (22 baris; Informatika 7, Bahasa Arab 5, Futsal 6, Karier 4)
INSERT INTO community_members (community_id, student_id, role, joined_at) VALUES
  (1, 1, 'admin',  now() - interval '60 days'),
  (1, 5, 'member', now() - interval '58 days'),
  (1, 9, 'member', now() - interval '57 days'),
  (1, 3, 'member', now() - interval '55 days'),
  (1, 4, 'member', now() - interval '54 days'),
  (1, 7, 'member', now() - interval '50 days'),
  (1, 11,'member', now() - interval '48 days'),
  (2, 2, 'admin',  now() - interval '55 days'),
  (2, 6, 'member', now() - interval '52 days'),
  (2, 11,'member', now() - interval '50 days'),
  (2, 12,'member', now() - interval '49 days'),
  (2, 8, 'member', now() - interval '45 days'),
  (3, 3, 'admin',  now() - interval '50 days'),
  (3, 9, 'member', now() - interval '48 days'),
  (3, 5, 'member', now() - interval '47 days'),
  (3, 4, 'member', now() - interval '46 days'),
  (3, 12,'member', now() - interval '44 days'),
  (3, 7, 'member', now() - interval '40 days'),
  (4, 10,'admin',  now() - interval '45 days'),
  (4, 12,'member', now() - interval '42 days'),
  (4, 8, 'member', now() - interval '41 days'),
  (4, 6, 'member', now() - interval '38 days');

-- 4. Postingan (post_id 1..30). community_id NULL = post biasa di feed kampus.
INSERT INTO posts (post_id, student_id, community_id, content, created_at) VALUES
  (1,  1,  1,  'Tugas praktikum minggu ini temanya join antar tabel. Ada yang sudah selesai? Boleh tanya-tanya di komentar.', now() - interval '5 minutes'),
  (2,  2,  NULL, 'Catatan: belajar mufradat 10 kata sehari lebih enak daripada mengerjakan 70 kata sekali seminggu.', now() - interval '42 minutes'),
  (3,  9,  1,  'Jangan lupa besok jam 10.00 ada sesi review kode bareng asisten lab untuk modul REST API.', now() - interval '90 minutes'),
  (4,  3,  3,  'Jadi futsal Sabtu ini jam 15.00 ya. Yang ikut tulis nama di komentar.', now() - interval '2 hours'),
  (5,  5,  1,  'Aku lagi coba optimasi query index di PostgreSQL buat data transaksi mahasiswa. Ada rekomendasi artikel atau dokumentasi yang gampang dipahami?', now() - interval '3 hours'),
  (6,  4,  NULL, 'Baru selesai baca artikel tentang menulis catatan yang rapi. Ternyata yang penting itu baca ulang, bukan nulisnya.', now() - interval '5 hours'),
  (7,  6,  2,  'Mufradat hari ini: مَكْتَبَة (maktabah) artinya perpustakaan. Coba pakai dalam satu kalimat.', now() - interval '8 hours'),
  (8,  11, 2,  'Ringkasan nahwu: mubtada dan khabar harus sesuai dalam jumlah dan jenis. Ada contoh lain?', now() - interval '12 hours'),
  (9,  10, 4,  'Kata kakak kelasku, portofolio lebih penting dari IPK kalau mau melamar internship. Setuju?', now() - interval '1 day'),
  (10, 12, NULL, 'Liburan semester kemarin aku pakai untuk belajar PostgreSQL dari nol lagi. Mulai dari desain tabel, constraint, sampai query join yang kemarin masih bingung.

Ternyata yang paling membantu itu bikin proyek kecil sendiri. Waktu bikin Campus Connect, aku jadi paham kenapa foreign key dan primary key gabungan penting, bukan sekadar teori di slide.

Kalau ada yang mau mulai belajar juga, saran aku: satu topik dulu, jangan lompat-lompat. Misalnya satu minggu khusus join, minggu berikutnya agregasi dan group by. Nanti kita diskusi lagi di komunitas Informatika.', now() - interval '1 day 2 hours'),
  (11, 8,  NULL, 'Rapat organisasi minggu ini pindah ke ruang 2.3, jam 16.00.', now() - interval '1 day 4 hours'),
  (12, 7,  2,  'Latihan terjemahan: "الطالب الجديد يقرأ الكتاب في المكتبة". Ada yang mau coba terjemahkan?', now() - interval '1 day 6 hours'),
  (13, 3,  NULL, 'Rekap futsal kemarin: menang 4-2. Terima kasih yang sudah datang.', now() - interval '1 day 8 hours'),
  (14, 4,  4,  'Info: ada lomba esai untuk mahasiswa, deadline akhir bulan. Tanya-tanya di komentar kalau mau.', now() - interval '2 days'),
  (15, 2,  2,  'Usul: tiap Jumat kita bahas satu bab nahwu bareng di komunitas ini. Siapa ikut?', now() - interval '2 days 3 hours'),
  (16, 1,  NULL, 'Rapikan skema relasional PostgreSQL untuk Campus Connect. Akhirnya tabel pertemanan dan komunitas jalan juga.', now() - interval '3 days'),
  (17, 5,  NULL, 'Besok praktikum jam 8 pagi di lab 3. Jangan lupa bawa laptop.', now() - interval '3 days 5 hours'),
  (18, 9,  3,  'Futsal latihan tambahan Rabu sore, yang mau ikut tulis nama ya.', now() - interval '3 days 9 hours'),
  (19, 10, NULL, 'Beasiswa semester depan sudah dibuka pendaftarannya, cek website kampus.', now() - interval '4 days'),
  (20, 6,  NULL, 'Hari ini belajar 15 kata baru. Alhamdulillah lancar.', now() - interval '4 days 2 hours'),
  (21, 11, NULL, 'Buku nahwu yang kemarin disarankan sudah sampai bab 3. Rekomendasi bagus.', now() - interval '4 days 6 hours'),
  (22, 8,  4,  'Ada yang punya contoh CV untuk magang? Boleh minta tolong ulas.', now() - interval '5 days'),
  (23, 12, NULL, 'Belajar desain dasarnya susah juga ya. Saran baca artikel untuk pemula?', now() - interval '5 days 4 hours'),
  (24, 7,  NULL, 'Bosen belajar sendirian. Ada yang mau belajar bareng di perpustakaan?', now() - interval '6 days'),
  (25, 3,  1,  'Tugas web dev: bikin form login pakai server action. Sudah ada yang deploy?', now() - interval '6 days 3 hours'),
  (26, 4,  NULL, 'Catatan kecil: menulis setiap hari 15 menit lebih mudah daripada 2 jam sekali seminggu.', now() - interval '7 days'),
  (27, 2,  NULL, 'Kosakata baru yang aku suka: اِجْتِهَاد (ijtihad) artinya kesungguhan atau usaha.', now() - interval '7 days 3 hours'),
  (28, 5,  4,  'Ada yang sudah pernah ikut program magang kampus? Sharing dong pengalamannya.', now() - interval '8 days'),
  (29, 9,  NULL, 'Minggu ini sibuk praktikum dan futsal. Tetap semangat ya semua.', now() - interval '8 days 4 hours'),
  (30, 10, 4,  'Nanti kalau ada waktu, aku mau buka sesi tanya jawab soal wawancara kerja.', now() - interval '9 days');

-- 5. Like pada post (PK gabungan = satu mahasiswa satu kali per post)
INSERT INTO likes (post_id, student_id) VALUES
  -- post 1: 4 like
  (1, 3), (1, 5), (1, 9), (1, 4),
  -- post 2 (aisyah): 9 like, termasuk devante -> tampil "Disukai" di feed
  (2, 1), (2, 3), (2, 4), (2, 5), (2, 6), (2, 7), (2, 8), (2, 9), (2, 11),
  -- post 3: 8
  (3, 3), (3, 4), (3, 5), (3, 6), (3, 7), (3, 8), (3, 9), (3, 12),
  -- post 4: 6
  (4, 1), (4, 4), (4, 5), (4, 9), (4, 11), (4, 12),
  -- post 5: 6
  (5, 1), (5, 3), (5, 4), (5, 9), (5, 11), (5, 12),
  -- post 6: 3
  (6, 2), (6, 9), (6, 10),
  -- post 7: 5
  (7, 2), (7, 4), (7, 5), (7, 8), (7, 11),
  -- post 8: 4
  (8, 2), (8, 6), (8, 8), (8, 12),
  -- post 9: 11
  (9, 1), (9, 2), (9, 3), (9, 4), (9, 5), (9, 6), (9, 7), (9, 8), (9, 9), (9, 11), (9, 12),
  -- post 10: 10
  (10, 1), (10, 2), (10, 3), (10, 4), (10, 5), (10, 6), (10, 7), (10, 8), (10, 9), (10, 11),
  -- post 11: 2
  (11, 3), (11, 4),
  -- post 12: 3
  (12, 2), (12, 6), (12, 11),
  -- post 13: 5
  (13, 1), (13, 4), (13, 5), (13, 9), (13, 12),
  -- post 14: 7
  (14, 1), (14, 2), (14, 3), (14, 5), (14, 6), (14, 8), (14, 10),
  -- post 15: 4
  (15, 1), (15, 4), (15, 6), (15, 11),
  -- post 16 (devante): 7 like
  (16, 3), (16, 4), (16, 2), (16, 6), (16, 11), (16, 8), (16, 10),
  -- post 17: 2
  (17, 1), (17, 3),
  -- post 18: 4
  (18, 1), (18, 4), (18, 5), (18, 12),
  -- post 19: 5
  (19, 1), (19, 2), (19, 3), (19, 4), (19, 11),
  -- post 20: 3
  (20, 2), (20, 11), (20, 12),
  -- post 21: 4
  (21, 2), (21, 6), (21, 8), (21, 12),
  -- post 22: 2
  (22, 10), (22, 12),
  -- post 23: 3
  (23, 4), (23, 9), (23, 11),
  -- post 24: 1
  (24, 4),
  -- post 25: 5
  (25, 1), (25, 2), (25, 5), (25, 8), (25, 9),
  -- post 26: 2
  (26, 2), (26, 6),
  -- post 27: 6
  (27, 1), (27, 3), (27, 6), (27, 8), (27, 11), (27, 12),
  -- post 28: 3
  (28, 2), (28, 10), (28, 12),
  -- post 29: 2
  (29, 3), (29, 7),
  -- post 30: 4
  (30, 1), (30, 3), (30, 8), (30, 12);

-- 6. Komentar (comment_id 1..40)
INSERT INTO comments (comment_id, post_id, student_id, content, created_at) VALUES
  (1,  1, 3,  'Aku sudah, tapi masih bingung LEFT JOIN.',                 now() - interval '4 minutes'),
  (2,  1, 5,  'Sama, besok kita diskusikan di kelas.',                     now() - interval '3 minutes'),
  (3,  1, 1,  'Oke, siap.',                                                now() - interval '2 minutes'),
  (4,  2, 11, 'Setuju, sehari sedikit tapi konsisten.',                    now() - interval '35 minutes'),
  (5,  2, 6,  'Mau coba juga ah.',                                         now() - interval '20 minutes'),
  (6,  3, 1,  'Siap, besok aku datang.',                                   now() - interval '80 minutes'),
  (7,  3, 3,  'Jam 10.00 di lab 3 kan?',                                   now() - interval '70 minutes'),
  (8,  3, 5,  'Aku bawa contoh kode REST API.',                            now() - interval '65 minutes'),
  (9,  3, 4,  'Boleh ikut?',                                               now() - interval '60 minutes'),
  (10, 4, 9,  'Ikut!',                                                     now() - interval '110 minutes'),
  (11, 4, 5,  'Aku ikut, jam 15.00 ya.',                                   now() - interval '105 minutes'),
  (12, 4, 4,  'Aku ikut juga.',                                            now() - interval '100 minutes'),
  (13, 4, 1,  'Ikut.',                                                     now() - interval '95 minutes'),
  (14, 4, 12, 'Masih ada slot?',                                           now() - interval '90 minutes'),
  (15, 5, 2,  'Coba lihat EXPLAIN ANALYZE dulu, biasanya ketahuan bagian mana yang lambat.', now() - interval '150 minutes'),
  (16, 5, 9,  'Aku punya catatan soal index, nanti aku share.',            now() - interval '140 minutes'),
  (17, 6, 2,  'Baca ulang itu paling sering kelewat, setuju.',             now() - interval '4 hours'),
  (18, 7, 2,  'Kita buat kalimat: ذهبت إلى المكتبة بعد الظهر.',             now() - interval '7 hours'),
  (19, 7, 11, 'Bagus, coba tambah contoh lain.',                           now() - interval '6 hours'),
  (20, 8, 2,  'Contoh lain: الرجلُ طويلٌ.',                                 now() - interval '10 hours'),
  (21, 8, 6,  'Catat, terima kasih.',                                      now() - interval '9 hours'),
  (22, 9, 8,  'Setuju, portofolio lebih nunjukin kemampuan.',              now() - interval '20 hours'),
  (23, 9, 12, 'Aku lagi siapin portofolio juga.',                          now() - interval '18 hours'),
  (24, 9, 4,  'IPK tetap penting untuk syarat awal, tapi portofolio yang bikin beda.', now() - interval '16 hours'),
  (25, 9, 1,  'Tulisannya jelas, makasih.',                                now() - interval '15 hours'),
  (26, 10, 4, 'Saran aku satu topik dulu.',                                now() - interval '26 hours'),
  (27, 10, 3, 'Terima kasih tipsnya.',                                     now() - interval '24 hours'),
  (28, 10, 5, 'Setuju, jangan lompat-lompat.',                             now() - interval '22 hours'),
  (29, 11, 9, 'Siap, catat.',                                              now() - interval '30 hours'),
  (30, 12, 11, 'الطالب الجديد يقرأ الكتاب في المكتبة artinya: Mahasiswa baru membaca buku di perpustakaan.', now() - interval '30 hours'),
  (31, 13, 9, 'Mantap, kemarin seru.',                                     now() - interval '28 hours'),
  (32, 13, 10, 'Sayang absen, minggu depan ikut.',                         now() - interval '27 hours'),
  (33, 14, 10, 'Aku share ke teman-teman ya.',                             now() - interval '44 hours'),
  (34, 16, 3, 'Skema memang perlu dirapikan dari awal.',                   now() - interval '60 hours'),
  (35, 16, 5, 'Tabel pertemanan yang bikin bingung, apalagi request dua arah.', now() - interval '56 hours'),
  (36, 17, 8, 'Sudah disiapkan.',                                          now() - interval '70 hours'),
  (37, 18, 3, 'Rabu sore aku ikut.',                                       now() - interval '70 hours'),
  (38, 18, 4, 'Kalau hujan semoga tetap jalan.',                           now() - interval '68 hours'),
  (39, 19, 1, 'Cek, makasih infonya.',                                     now() - interval '90 hours'),
  (40, 24, 4, 'Boleh. Perpustakaan jam 1 siang.',                          now() - interval '140 hours');

-- 7. Pertemanan (student_id = pengirim request, friend_id = penerima)
INSERT INTO friendships (student_id, friend_id, status, created_at, responded_at) VALUES
  -- devante: 2 teman accepted, 2 permintaan masuk pending, 1 terkirim pending
  (1, 3,  'accepted', now() - interval '40 days', now() - interval '39 days'),
  (1, 4,  'accepted', now() - interval '35 days', now() - interval '34 days'),
  (2, 1,  'pending',  now() - interval '10 minutes', NULL),
  (5, 1,  'pending',  now() - interval '2 hours', NULL),
  (1, 12, 'pending',  now() - interval '1 hour', NULL),
  -- relasi lain antar mahasiswa
  (2, 6,  'accepted', now() - interval '30 days', now() - interval '29 days'),
  (3, 5,  'accepted', now() - interval '28 days', now() - interval '27 days'),
  (9, 4,  'accepted', now() - interval '25 days', now() - interval '24 days'),
  (10, 8, 'accepted', now() - interval '22 days', now() - interval '21 days'),
  (11, 2, 'pending',  now() - interval '3 days', NULL),
  (7, 3,  'pending',  now() - interval '5 days', NULL),
  (12, 10,'accepted', now() - interval '20 days', now() - interval '19 days'),
  (6, 11, 'accepted', now() - interval '18 days', now() - interval '17 days'),
  (7, 5,  'declined', now() - interval '12 days', now() - interval '11 days'),
  (8, 3,  'accepted', now() - interval '15 days', now() - interval '14 days');

-- 8. Sequence identity di-setel ulang ke id maksimum, supaya INSERT berikutnya tidak bentrok PK.
SELECT setval(pg_get_serial_sequence('students',    'student_id'),    (SELECT max(student_id)    FROM students));
SELECT setval(pg_get_serial_sequence('communities', 'community_id'),  (SELECT max(community_id)  FROM communities));
SELECT setval(pg_get_serial_sequence('posts',       'post_id'),       (SELECT max(post_id)       FROM posts));
SELECT setval(pg_get_serial_sequence('comments',    'comment_id'),    (SELECT max(comment_id)    FROM comments));
