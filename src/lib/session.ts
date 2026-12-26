import { redirect } from "next/navigation";
import { auth } from "./auth/server";
import { pool } from "./db";
import type { Student } from "./types";

export type AuthUser = {
  id: string;
  email?: string | null;
  name?: string | null;
};

/* Ambil user Neon Auth dari request saat ini; null kalau belum login. */
export async function getAuthUser(): Promise<AuthUser | null> {
  const { data, error } = await auth.getSession();
  if (error) {
    console.error("[auth] session lookup failed", error.status, error.code);
    return null;
  }
  return data?.user ?? null;
}

export async function getStudentByAuthId(authUserId: string): Promise<Student | null> {
  const { rows } = await pool.query<Student>(
    "select student_id, username, full_name, bio, created_at from students where auth_user_id = $1",
    [authUserId],
  );
  return rows[0] ?? null;
}

export async function getViewer(): Promise<Student | null> {
  const user = await getAuthUser();
  if (!user) return null;
  return getStudentByAuthId(user.id);
}

/* Dipakai halaman di dalam (app): belum login -> /login; sudah login tapi belum punya profil -> /onboarding. */
export async function requireViewer(): Promise<Student> {
  const user = await getAuthUser();
  if (!user) redirect("/login");
  const viewer = await getStudentByAuthId(user.id);
  if (!viewer) redirect("/onboarding");
  return viewer;
}
