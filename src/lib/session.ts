import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { pool } from "./db";
import type { Student } from "./types";

/* Nama cookie sesi demo: isinya student_id, bukan token acak (cukup untuk belajar). */
export const VIEWER_COOKIE = "cc_student";

export async function getViewer(): Promise<Student | null> {
  const jar = await cookies();
  const raw = jar.get(VIEWER_COOKIE)?.value;
  const id = Number(raw);
  if (!raw || !Number.isInteger(id)) return null;

  const { rows } = await pool.query<Student>(
    "select student_id, username, full_name, bio, created_at from students where student_id = $1",
    [id],
  );
  return rows[0] ?? null;
}

/* Dipakai halaman di dalam (app): kalau belum pilih akun, lempar ke /login. */
export async function requireViewer(): Promise<Student> {
  const viewer = await getViewer();
  if (!viewer) redirect("/login");
  return viewer;
}
