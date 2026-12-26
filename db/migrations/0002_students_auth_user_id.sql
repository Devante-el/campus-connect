-- Hubungkan profil aplikasi (students) dengan user Neon Auth.
-- Nullable: baris seed lama tetap ada sebagai penulis konten, sedangkan user baru diisi auth_user_id.
-- Kolom auth_user_id merujuk neon_auth."user"(id) secara logis; foreign key lintas schema tidak dipasang
-- agar skema tetap bisa dijalankan di Postgres lokal tanpa schema neon_auth.

ALTER TABLE students ADD COLUMN IF NOT EXISTS auth_user_id text;
CREATE UNIQUE INDEX IF NOT EXISTS students_auth_user_id_idx ON students (auth_user_id);
