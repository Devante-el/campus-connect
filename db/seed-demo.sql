-- Campus Connect — seed demo NON-DESTRUKTIF (12 mahasiswa, 4 komunitas, 30 post, 40 komentar, like, pertemanan)
--
-- Dipakai lewat npm run db:seed (scripts/db-seed.mjs) di Neon/Postgres remote.
-- Perbedaan dengan db/seed.sql (khusus reset lokal lewat db:reset):
--   - Tidak ada TRUNCATE/DELETE/UPDATE/DROP. Hanya INSERT.
--   - Semua ID seed digeser ke blok 1001+ (mahasiswa 1001..1012, komunitas 1001..1004,
--     post 1001..1030, komentar 1001..1040) supaya tidak bentrok dengan akun/postingan asli.
--   - Sequence identity tidak di-reset dan tidak diubah; data baru tetap memakai nextval sequence.
--   - Script menolak jalan kalau ada bentrok username/email/nama komunitas/ID dengan data asli.
--   - Dijalankan dalam satu transaksi; gagal di tengah = rollback total.
--   - Aman untuk akun Neon Auth: schema neon_auth tidak disentuh; profil di students tetap utuh.
-- 1. Mahasiswa (student_id 1..12)
INSERT INTO students (student_id, username, email, full_name, bio, created_at) VALUES
  (1001,  'devante',         'devante@unsia.ac.id',  'Devante El Asad',     'Informatika UNSIA. Belajar backend dan PostgreSQL.', now() - interval '120 days'),
  (1002,  'aisyah_rahma',    'aisyah@lipia.ac.id',   'Aisyah Rahma',        'Mahasiswa LIPIA, bahasa Arab.',                      now() - interval '110 days'),
  (1003,  'bagas_pratama',   'bagas@unsia.ac.id',    'Bagas Pratama',       'Belajar web dev, futsal tiap Sabtu.',                now() - interval '105 days'),
  (1004,  'citra_lestari',   'citra@unsia.ac.id',    'Citra Lestari',       'Suka menulis dan berdiskusi.',                       now() - interval '100 days'),
  (1005,  'dimas_saputra',   'dimas@unsia.ac.id',    'Dimas Saputra',       'Mahasiswa informatika, suka data.',                  now() - interval '95 days'),
  (1006,  'fatimah_zahra',   'fatimah@lipia.ac.id',  'Fatimah Zahra',       'Bahasa Arab, pemula.',                               now() - interval '90 days'),
  (1007,  'galih_wicaksono', 'galih@unsia.ac.id',    'Galih Wicaksono',     NULL,                                                 now() - interval '85 days'),
  (1008,  'hanif_abdurrahman','hanif@unsia.ac.id',   'Hanif Abdurrahman',   'Organisasi dan kepemimpinan.',                       now() - interval '80 days'),
  (1009,  'intan_permata',   'intan@unsia.ac.id',    'Intan Permata',       'Futsal, dan suka koding.',                           now() - interval '75 days'),
  (1010, 'joko_susilo',     'joko@unsia.ac.id',     'Joko Susilo',         'Alumni yang suka karier.',                           now() - interval '70 days'),
  (1011, 'khansa_amira',    'khansa@lipia.ac.id',   'Khansa Amira',        'Sastra Arab dan bahasa.',                            now() - interval '65 days'),
  (1012, 'lukman_hakim',    'lukman@unsia.ac.id',   'Lukman Hakim',        'Tukang ngopi, belajar desain.',                      now() - interval '60 days');

-- 2. Komunitas (community_id 1..4)
INSERT INTO communities (community_id, name, description, created_by, created_at) VALUES
  (1001, 'Informatika', 'Diskusi praktikum, tugas, dan proyek informatika.', 1001,  now() - interval '60 days'),
  (1002, 'Bahasa Arab', 'Belajar mufradat, nahwu, dan latihan terjemahan.', 1002,  now() - interval '55 days'),
  (1003, 'Futsal Kampus', 'Futsal tiap Sabtu sore di lapangan kampus.', 1003,  now() - interval '50 days'),
  (1004, 'Karier & Beasiswa','Info beasiswa, magang, dan persiapan kerja.',         1010, now() - interval '45 days');

-- 3. Keanggotaan komunitas (22 baris; Informatika 7, Bahasa Arab 5, Futsal 6, Karier 4)
INSERT INTO community_members (community_id, student_id, role, joined_at) VALUES
  (1001, 1001, 'admin',  now() - interval '60 days'),
  (1001, 1005, 'member', now() - interval '58 days'),
  (1001, 1009, 'member', now() - interval '57 days'),
  (1001, 1003, 'member', now() - interval '55 days'),
  (1001, 1004, 'member', now() - interval '54 days'),
  (1001, 1007, 'member', now() - interval '50 days'),
  (1001, 1011,'member', now() - interval '48 days'),
  (1002, 1002, 'admin',  now() - interval '55 days'),
  (1002, 1006, 'member', now() - interval '52 days'),
  (1002, 1011,'member', now() - interval '50 days'),
  (1002, 1012,'member', now() - interval '49 days'),
  (1002, 1008, 'member', now() - interval '45 days'),
  (1003, 1003, 'admin',  now() - interval '50 days'),
  (1003, 1009, 'member', now() - interval '48 days'),
  (1003, 1005, 'member', now() - interval '47 days'),
  (1003, 1004, 'member', now() - interval '46 days'),
  (1003, 1012,'member', now() - interval '44 days'),
  (1003, 1007, 'member', now() - interval '40 days'),
  (1004, 1010,'admin',  now() - interval '45 days'),
  (1004, 1012,'member', now() - interval '42 days'),
  (1004, 1008, 'member', now() - interval '41 days'),
  (1004, 1006, 'member', now() - interval '38 days');

-- 4. Postingan (post_id 1..30). community_id NULL = post biasa di feed kampus.
INSERT INTO posts (post_id, student_id, community_id, content, created_at) VALUES
  (1001, 1001, 1001,  'Tugas praktikum minggu ini temanya join antar tabel. Ada yang sudah selesai? Boleh tanya-tanya di komentar.', now() - interval '5 minutes'),
  (1002, 1002, NULL, 'Catatan: belajar mufradat 10 kata sehari lebih enak daripada mengerjakan 70 kata sekali seminggu.', now() - interval '42 minutes'),
  (1003, 1009, 1001,  'Jangan lupa besok jam 10.00 ada sesi review kode bareng asisten lab untuk modul REST API.', now() - interval '90 minutes'),
  (1004, 1003, 1003,  'Jadi futsal Sabtu ini jam 15.00 ya. Yang ikut tulis nama di komentar.', now() - interval '2 hours'),
  (1005, 1005, 1001,  'Aku lagi coba optimasi query index di PostgreSQL buat data transaksi mahasiswa. Ada rekomendasi artikel atau dokumentasi yang gampang dipahami?', now() - interval '3 hours'),
  (1006, 1004, NULL, 'Baru selesai baca artikel tentang menulis catatan yang rapi. Ternyata yang penting itu baca ulang, bukan nulisnya.', now() - interval '5 hours'),
  (1007, 1006, 1002,  'Mufradat hari ini: مَكْتَبَة (maktabah) artinya perpustakaan. Coba pakai dalam satu kalimat.', now() - interval '8 hours'),
  (1008, 1011, 1002,  'Ringkasan nahwu: mubtada dan khabar harus sesuai dalam jumlah dan jenis. Ada contoh lain?', now() - interval '12 hours'),
  (1009, 1010, 1004,  'Kata kakak kelasku, portofolio lebih penting dari IPK kalau mau melamar internship. Setuju?', now() - interval '1 day'),
  (1010, 1012, NULL, 'Liburan semester kemarin aku pakai untuk belajar PostgreSQL dari nol lagi. Mulai dari desain tabel, constraint, sampai query join yang kemarin masih bingung.

Ternyata yang paling membantu itu bikin proyek kecil sendiri. Waktu bikin Campus Connect, aku jadi paham kenapa foreign key dan primary key gabungan penting, bukan sekadar teori di slide.

Kalau ada yang mau mulai belajar juga, saran aku: satu topik dulu, jangan lompat-lompat. Misalnya satu minggu khusus join, minggu berikutnya agregasi dan group by. Nanti kita diskusi lagi di komunitas Informatika.', now() - interval '1 day 2 hours'),
  (1011, 1008, NULL, 'Rapat organisasi minggu ini pindah ke ruang 2.3, jam 16.00.', now() - interval '1 day 4 hours'),
  (1012, 1007, 1002,  'Latihan terjemahan: "الطالب الجديد يقرأ الكتاب في المكتبة". Ada yang mau coba terjemahkan?', now() - interval '1 day 6 hours'),
  (1013, 1003, NULL, 'Rekap futsal kemarin: menang 4-2. Terima kasih yang sudah datang.', now() - interval '1 day 8 hours'),
  (1014, 1004, 1004,  'Info: ada lomba esai untuk mahasiswa, deadline akhir bulan. Tanya-tanya di komentar kalau mau.', now() - interval '2 days'),
  (1015, 1002, 1002,  'Usul: tiap Jumat kita bahas satu bab nahwu bareng di komunitas ini. Siapa ikut?', now() - interval '2 days 3 hours'),
  (1016, 1001, NULL, 'Rapikan skema relasional PostgreSQL untuk Campus Connect. Akhirnya tabel pertemanan dan komunitas jalan juga.', now() - interval '3 days'),
  (1017, 1005, NULL, 'Besok praktikum jam 8 pagi di lab 3. Jangan lupa bawa laptop.', now() - interval '3 days 5 hours'),
  (1018, 1009, 1003,  'Futsal latihan tambahan Rabu sore, yang mau ikut tulis nama ya.', now() - interval '3 days 9 hours'),
  (1019, 1010, NULL, 'Beasiswa semester depan sudah dibuka pendaftarannya, cek website kampus.', now() - interval '4 days'),
  (1020, 1006, NULL, 'Hari ini belajar 15 kata baru. Alhamdulillah lancar.', now() - interval '4 days 2 hours'),
  (1021, 1011, NULL, 'Buku nahwu yang kemarin disarankan sudah sampai bab 3. Rekomendasi bagus.', now() - interval '4 days 6 hours'),
  (1022, 1008, 1004,  'Ada yang punya contoh CV untuk magang? Boleh minta tolong ulas.', now() - interval '5 days'),
  (1023, 1012, NULL, 'Belajar desain dasarnya susah juga ya. Saran baca artikel untuk pemula?', now() - interval '5 days 4 hours'),
  (1024, 1007, NULL, 'Bosen belajar sendirian. Ada yang mau belajar bareng di perpustakaan?', now() - interval '6 days'),
  (1025, 1003, 1001,  'Tugas web dev: bikin form login pakai server action. Sudah ada yang deploy?', now() - interval '6 days 3 hours'),
  (1026, 1004, NULL, 'Catatan kecil: menulis setiap hari 15 menit lebih mudah daripada 2 jam sekali seminggu.', now() - interval '7 days'),
  (1027, 1002, NULL, 'Kosakata baru yang aku suka: اِجْتِهَاد (ijtihad) artinya kesungguhan atau usaha.', now() - interval '7 days 3 hours'),
  (1028, 1005, 1004,  'Ada yang sudah pernah ikut program magang kampus? Sharing dong pengalamannya.', now() - interval '8 days'),
  (1029, 1009, NULL, 'Minggu ini sibuk praktikum dan futsal. Tetap semangat ya semua.', now() - interval '8 days 4 hours'),
  (1030, 1010, 1004,  'Nanti kalau ada waktu, aku mau buka sesi tanya jawab soal wawancara kerja.', now() - interval '9 days');

-- 5. Like pada post (PK gabungan = satu mahasiswa satu kali per post)
INSERT INTO likes (post_id, student_id) VALUES
  -- post 1: 4 like
  (1001, 1003), (1001, 1005), (1001, 1009), (1001, 1004),
  -- post 2 (aisyah): 9 like, termasuk devante -> tampil "Disukai" di feed
  (1002, 1001), (1002, 1003), (1002, 1004), (1002, 1005), (1002, 1006), (1002, 1007), (1002, 1008), (1002, 1009), (1002, 1011),
  -- post 3: 8
  (1003, 1003), (1003, 1004), (1003, 1005), (1003, 1006), (1003, 1007), (1003, 1008), (1003, 1009), (1003, 1012),
  -- post 4: 6
  (1004, 1001), (1004, 1004), (1004, 1005), (1004, 1009), (1004, 1011), (1004, 1012),
  -- post 5: 6
  (1005, 1001), (1005, 1003), (1005, 1004), (1005, 1009), (1005, 1011), (1005, 1012),
  -- post 6: 3
  (1006, 1002), (1006, 1009), (1006, 1010),
  -- post 7: 5
  (1007, 1002), (1007, 1004), (1007, 1005), (1007, 1008), (1007, 1011),
  -- post 8: 4
  (1008, 1002), (1008, 1006), (1008, 1008), (1008, 1012),
  -- post 9: 11
  (1009, 1001), (1009, 1002), (1009, 1003), (1009, 1004), (1009, 1005), (1009, 1006), (1009, 1007), (1009, 1008), (1009, 1009), (1009, 1011), (1009, 1012),
  -- post 10: 10
  (1010, 1001), (1010, 1002), (1010, 1003), (1010, 1004), (1010, 1005), (1010, 1006), (1010, 1007), (1010, 1008), (1010, 1009), (1010, 1011),
  -- post 11: 2
  (1011, 1003), (1011, 1004),
  -- post 12: 3
  (1012, 1002), (1012, 1006), (1012, 1011),
  -- post 13: 5
  (1013, 1001), (1013, 1004), (1013, 1005), (1013, 1009), (1013, 1012),
  -- post 14: 7
  (1014, 1001), (1014, 1002), (1014, 1003), (1014, 1005), (1014, 1006), (1014, 1008), (1014, 1010),
  -- post 15: 4
  (1015, 1001), (1015, 1004), (1015, 1006), (1015, 1011),
  -- post 16 (devante): 7 like
  (1016, 1003), (1016, 1004), (1016, 1002), (1016, 1006), (1016, 1011), (1016, 1008), (1016, 1010),
  -- post 17: 2
  (1017, 1001), (1017, 1003),
  -- post 18: 4
  (1018, 1001), (1018, 1004), (1018, 1005), (1018, 1012),
  -- post 19: 5
  (1019, 1001), (1019, 1002), (1019, 1003), (1019, 1004), (1019, 1011),
  -- post 20: 3
  (1020, 1002), (1020, 1011), (1020, 1012),
  -- post 21: 4
  (1021, 1002), (1021, 1006), (1021, 1008), (1021, 1012),
  -- post 22: 2
  (1022, 1010), (1022, 1012),
  -- post 23: 3
  (1023, 1004), (1023, 1009), (1023, 1011),
  -- post 24: 1
  (1024, 1004),
  -- post 25: 5
  (1025, 1001), (1025, 1002), (1025, 1005), (1025, 1008), (1025, 1009),
  -- post 26: 2
  (1026, 1002), (1026, 1006),
  -- post 27: 6
  (1027, 1001), (1027, 1003), (1027, 1006), (1027, 1008), (1027, 1011), (1027, 1012),
  -- post 28: 3
  (1028, 1002), (1028, 1010), (1028, 1012),
  -- post 29: 2
  (1029, 1003), (1029, 1007),
  -- post 30: 4
  (1030, 1001), (1030, 1003), (1030, 1008), (1030, 1012);

-- 6. Komentar (comment_id 1..40)
INSERT INTO comments (comment_id, post_id, student_id, content, created_at) VALUES
  (1001, 1001, 1003,  'Aku sudah, tapi masih bingung LEFT JOIN.',                 now() - interval '4 minutes'),
  (1002, 1001, 1005,  'Sama, besok kita diskusikan di kelas.',                     now() - interval '3 minutes'),
  (1003, 1001, 1001,  'Oke, siap.',                                                now() - interval '2 minutes'),
  (1004, 1002, 1011, 'Setuju, sehari sedikit tapi konsisten.',                    now() - interval '35 minutes'),
  (1005, 1002, 1006,  'Mau coba juga ah.',                                         now() - interval '20 minutes'),
  (1006, 1003, 1001,  'Siap, besok aku datang.',                                   now() - interval '80 minutes'),
  (1007, 1003, 1003,  'Jam 10.00 di lab 3 kan?',                                   now() - interval '70 minutes'),
  (1008, 1003, 1005,  'Aku bawa contoh kode REST API.',                            now() - interval '65 minutes'),
  (1009, 1003, 1004,  'Boleh ikut?',                                               now() - interval '60 minutes'),
  (1010, 1004, 1009,  'Ikut!',                                                     now() - interval '110 minutes'),
  (1011, 1004, 1005,  'Aku ikut, jam 15.00 ya.',                                   now() - interval '105 minutes'),
  (1012, 1004, 1004,  'Aku ikut juga.',                                            now() - interval '100 minutes'),
  (1013, 1004, 1001,  'Ikut.',                                                     now() - interval '95 minutes'),
  (1014, 1004, 1012, 'Masih ada slot?',                                           now() - interval '90 minutes'),
  (1015, 1005, 1002,  'Coba lihat EXPLAIN ANALYZE dulu, biasanya ketahuan bagian mana yang lambat.', now() - interval '150 minutes'),
  (1016, 1005, 1009,  'Aku punya catatan soal index, nanti aku share.',            now() - interval '140 minutes'),
  (1017, 1006, 1002,  'Baca ulang itu paling sering kelewat, setuju.',             now() - interval '4 hours'),
  (1018, 1007, 1002,  'Kita buat kalimat: ذهبت إلى المكتبة بعد الظهر.',             now() - interval '7 hours'),
  (1019, 1007, 1011, 'Bagus, coba tambah contoh lain.',                           now() - interval '6 hours'),
  (1020, 1008, 1002,  'Contoh lain: الرجلُ طويلٌ.',                                 now() - interval '10 hours'),
  (1021, 1008, 1006,  'Catat, terima kasih.',                                      now() - interval '9 hours'),
  (1022, 1009, 1008,  'Setuju, portofolio lebih nunjukin kemampuan.',              now() - interval '20 hours'),
  (1023, 1009, 1012, 'Aku lagi siapin portofolio juga.',                          now() - interval '18 hours'),
  (1024, 1009, 1004,  'IPK tetap penting untuk syarat awal, tapi portofolio yang bikin beda.', now() - interval '16 hours'),
  (1025, 1009, 1001,  'Tulisannya jelas, makasih.',                                now() - interval '15 hours'),
  (1026, 1010, 1004, 'Saran aku satu topik dulu.',                                now() - interval '26 hours'),
  (1027, 1010, 1003, 'Terima kasih tipsnya.',                                     now() - interval '24 hours'),
  (1028, 1010, 1005, 'Setuju, jangan lompat-lompat.',                             now() - interval '22 hours'),
  (1029, 1011, 1009, 'Siap, catat.',                                              now() - interval '30 hours'),
  (1030, 1012, 1011, 'الطالب الجديد يقرأ الكتاب في المكتبة artinya: Mahasiswa baru membaca buku di perpustakaan.', now() - interval '30 hours'),
  (1031, 1013, 1009, 'Mantap, kemarin seru.',                                     now() - interval '28 hours'),
  (1032, 1013, 1010, 'Sayang absen, minggu depan ikut.',                         now() - interval '27 hours'),
  (1033, 1014, 1010, 'Aku share ke teman-teman ya.',                             now() - interval '44 hours'),
  (1034, 1016, 1003, 'Skema memang perlu dirapikan dari awal.',                   now() - interval '60 hours'),
  (1035, 1016, 1005, 'Tabel pertemanan yang bikin bingung, apalagi request dua arah.', now() - interval '56 hours'),
  (1036, 1017, 1008, 'Sudah disiapkan.',                                          now() - interval '70 hours'),
  (1037, 1018, 1003, 'Rabu sore aku ikut.',                                       now() - interval '70 hours'),
  (1038, 1018, 1004, 'Kalau hujan semoga tetap jalan.',                           now() - interval '68 hours'),
  (1039, 1019, 1001, 'Cek, makasih infonya.',                                     now() - interval '90 hours'),
  (1040, 1024, 1004, 'Boleh. Perpustakaan jam 1 siang.',                          now() - interval '140 hours');

-- 7. Pertemanan (student_id = pengirim request, friend_id = penerima)
INSERT INTO friendships (student_id, friend_id, status, created_at, responded_at) VALUES
  -- devante: 2 teman accepted, 2 permintaan masuk pending, 1 terkirim pending
  (1001, 1003,  'accepted', now() - interval '40 days', now() - interval '39 days'),
  (1001, 1004,  'accepted', now() - interval '35 days', now() - interval '34 days'),
  (1002, 1001,  'pending',  now() - interval '10 minutes', NULL),
  (1005, 1001,  'pending',  now() - interval '2 hours', NULL),
  (1001, 1012, 'pending',  now() - interval '1 hour', NULL),
  -- relasi lain antar mahasiswa
  (1002, 1006,  'accepted', now() - interval '30 days', now() - interval '29 days'),
  (1003, 1005,  'accepted', now() - interval '28 days', now() - interval '27 days'),
  (1009, 1004,  'accepted', now() - interval '25 days', now() - interval '24 days'),
  (1010, 1008, 'accepted', now() - interval '22 days', now() - interval '21 days'),
  (1011, 1002, 'pending',  now() - interval '3 days', NULL),
  (1007, 1003,  'pending',  now() - interval '5 days', NULL),
  (1012, 1010,'accepted', now() - interval '20 days', now() - interval '19 days'),
  (1006, 1011, 'accepted', now() - interval '18 days', now() - interval '17 days'),
  (1007, 1005,  'declined', now() - interval '12 days', now() - interval '11 days'),
  (1008, 1003,  'accepted', now() - interval '15 days', now() - interval '14 days');
-- Sequence tidak diubah: ID seed memakai blok 1001+ sehingga nextval untuk data baru tetap aman.
