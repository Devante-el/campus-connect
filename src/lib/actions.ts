"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { auth } from "./auth/server";
import { pool } from "./db";
import { getAuthUser, getStudentByAuthId } from "./session";
import type { ActionState } from "./types";

/* Semua aksi di bawah butuh profil students yang terhubung ke user Neon Auth. */
async function requireViewerId(): Promise<number> {
  const user = await getAuthUser();
  if (!user) throw new Error("Belum masuk sebagai mahasiswa.");
  const viewer = await getStudentByAuthId(user.id);
  if (!viewer) throw new Error("Profil mahasiswa belum dibuat.");
  return viewer.student_id;
}

/* Padanan pesan error Neon Auth: jangan bocorkan detail internal ke UI. */
function mapAuthError(error: { status?: number; message?: string } | null, fallback: string): string {
  const status = error?.status ?? 0;
  const message = (error?.message ?? "").toLowerCase();
  if (status === 429 || message.includes("too many") || message.includes("rate limit")) {
    return "Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi.";
  }
  if (message.includes("already exists") || message.includes("already registered") || message.includes("user exists")) {
    return "Email sudah terdaftar. Silakan masuk.";
  }
  if (message.includes("password") && (message.includes("at least") || message.includes("too short") || message.includes("minimum"))) {
    return "Password minimal 8 karakter.";
  }
  if (status === 401 || message.includes("invalid") || message.includes("credential") || message.includes("password")) {
    return "Email atau password salah.";
  }
  return fallback;
}

/* Semua halaman di bawah root memakai data yang berubah, jadi revalidate semuanya. */
function revalidateApp(): void {
  revalidatePath("/", "layout");
}

function toInt(value: FormDataEntryValue | null): number | null {
  const n = Number(value);
  return Number.isInteger(n) ? n : null;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const USERNAME_RE = /^[a-z0-9_]{3,30}$/;

export async function signInAction(formData: FormData): Promise<ActionState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  if (!EMAIL_RE.test(email)) return { error: "Format email belum benar." };
  if (!password) return { error: "Password wajib diisi." };

  const { error } = await auth.signIn.email({ email, password });
  if (error) {
    console.error("[auth] signIn failed", error.status, error.code);
    return { error: mapAuthError(error, "Gagal masuk. Coba lagi.") };
  }
  redirect("/");
}

export async function signUpAction(formData: FormData): Promise<ActionState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  if (name.length < 2 || name.length > 80) return { error: "Nama harus 2-80 karakter." };
  if (!EMAIL_RE.test(email)) return { error: "Format email belum benar." };
  if (password.length < 8) return { error: "Password minimal 8 karakter." };
  if (password.length > 128) return { error: "Password maksimal 128 karakter." };

  const { error } = await auth.signUp.email({ name, email, password });
  if (error) {
    console.error("[auth] signUp failed", error.status, error.code);
    return { error: mapAuthError(error, "Pendaftaran gagal. Coba lagi.") };
  }
  redirect("/onboarding");
}

export async function completeOnboardingAction(formData: FormData): Promise<ActionState> {
  const user = await getAuthUser();
  if (!user) redirect("/login");

  const existing = await getStudentByAuthId(user.id);
  if (existing) redirect("/");

  const username = String(formData.get("username") ?? "").trim().toLowerCase();
  const fullName = String(formData.get("full_name") ?? "").trim();
  const bio = String(formData.get("bio") ?? "").trim();
  const email = (user.email ?? "").trim().toLowerCase();

  if (!USERNAME_RE.test(username)) {
    return { error: "Username harus 3-30 karakter: huruf kecil, angka, atau underscore." };
  }
  if (fullName.length < 2 || fullName.length > 80) return { error: "Nama lengkap harus 2-80 karakter." };
  if (bio.length > 160) return { error: "Bio maksimal 160 karakter." };
  if (!EMAIL_RE.test(email)) return { error: "Akun Neon Auth belum punya email yang valid." };

  try {
    await pool.query(
      "insert into students (auth_user_id, username, email, full_name, bio) values ($1, $2, $3, $4, $5)",
      [user.id, username, email, fullName, bio || null],
    );
  } catch (error) {
    const pgError = error as { code?: string; constraint?: string };
    if (pgError.code === "23505") {
      return {
        error: pgError.constraint === "students_username_key"
          ? "Username sudah dipakai. Coba yang lain."
          : "Email ini sudah dipakai profil lain. Gunakan email lain.",
      };
    }
    console.error("[auth] onboarding insert failed", pgError.code, pgError.constraint);
    return { error: "Profil gagal disimpan. Coba lagi." };
  }

  revalidateApp();
  redirect("/");
}

export async function signOutAction(): Promise<void> {
  const { error } = await auth.signOut();
  if (error) console.error("[auth] signOut failed", error.status, error.code);
  redirect("/login");
}

export async function createPostAction(formData: FormData): Promise<ActionState> {
  const viewerId = await requireViewerId();
  const content = String(formData.get("content") ?? "").trim();
  const communityId = formData.get("community_id") ? toInt(formData.get("community_id")) : null;

  if (content.length < 1) return { error: "Postingan belum ditulis." };
  if (content.length > 2000) return { error: "Postingan maksimal 2000 karakter." };
  if (communityId !== null) {
    const member = await pool.query(
      "select 1 from community_members where community_id = $1 and student_id = $2",
      [communityId, viewerId],
    );
    if (!member.rowCount) return { error: "Kamu belum bergabung di komunitas ini." };
  }

  try {
    await pool.query(
      "insert into posts (student_id, community_id, content) values ($1, $2, $3)",
      [viewerId, communityId, content],
    );
  } catch (err) {
    console.error("createPostAction", err);
    return { error: "Gagal menyimpan postingan. Coba lagi." };
  }
  revalidateApp();
  return { error: null };
}

export async function deletePostAction(formData: FormData): Promise<void> {
  const viewerId = await requireViewerId();
  const postId = toInt(formData.get("post_id"));
  if (postId === null) return;
  try {
    // syarat student_id = viewerId: tidak bisa menghapus post orang lain
    await pool.query("delete from posts where post_id = $1 and student_id = $2", [postId, viewerId]);
  } catch (err) {
    console.error("deletePostAction", err);
  }
  revalidateApp();
}

/*
 * Toggle like dalam satu query:
 * - kalau baris like sudah ada -> DELETE ... RETURNING mengembalikannya, lalu INSERT tidak jalan;
 * - kalau belum ada -> DELETE kosong, INSERT jalan.
 */
export async function toggleLikeAction(formData: FormData): Promise<void> {
  const viewerId = await requireViewerId();
  const postId = toInt(formData.get("post_id"));
  if (postId === null) return;
  try {
    await pool.query(
      `with removed as (
         delete from likes where post_id = $1 and student_id = $2 returning 1
       )
       insert into likes (post_id, student_id)
       select $1, $2 where not exists (select 1 from removed)
       on conflict (post_id, student_id) do nothing`,
      [postId, viewerId],
    );
  } catch (err) {
    console.error("toggleLikeAction", err);
  }
  revalidateApp();
}

export async function addCommentAction(formData: FormData): Promise<ActionState> {
  const viewerId = await requireViewerId();
  const postId = toInt(formData.get("post_id"));
  const content = String(formData.get("content") ?? "").trim();

  if (postId === null) return { error: "Postingan tidak ditemukan." };
  if (content.length < 1) return { error: "Komentar belum ditulis." };
  if (content.length > 1000) return { error: "Komentar maksimal 1000 karakter." };

  try {
    await pool.query(
      "insert into comments (post_id, student_id, content) values ($1, $2, $3)",
      [postId, viewerId, content],
    );
  } catch (err) {
    console.error("addCommentAction", err);
    return { error: "Gagal mengirim komentar. Coba lagi." };
  }
  revalidateApp();
  return { error: null };
}

/*
 * Kirim permintaan pertemanan dalam satu transaksi:
 * - kalau dia sudah mengirim pending ke kita, langsung ACCEPT (tidak bikin dua baris);
 * - kalau belum ada relasi / dulu declined, INSERT (atau reset ke pending).
 */
export async function sendFriendRequestAction(formData: FormData): Promise<void> {
  const viewerId = await requireViewerId();
  const targetId = toInt(formData.get("target_id"));
  if (targetId === null || targetId === viewerId) return;

  const client = await pool.connect();
  try {
    await client.query("begin");
    const accepted = await client.query(
      "update friendships set status = 'accepted', responded_at = now() where student_id = $1 and friend_id = $2 and status = 'pending'",
      [targetId, viewerId],
    );
    if (!accepted.rowCount) {
      await client.query(
        `insert into friendships (student_id, friend_id, status)
         values ($1, $2, 'pending')
         on conflict (student_id, friend_id)
         do update set status = 'pending', created_at = now(), responded_at = null
         where friendships.status = 'declined'`,
        [viewerId, targetId],
      );
    }
    await client.query("commit");
  } catch (err) {
    await client.query("rollback");
    console.error("sendFriendRequestAction", err);
  } finally {
    client.release();
  }
  revalidateApp();
}

export async function respondFriendAction(formData: FormData): Promise<void> {
  const viewerId = await requireViewerId();
  const requesterId = toInt(formData.get("requester_id"));
  const decision = formData.get("decision");
  if (requesterId === null || (decision !== "accepted" && decision !== "declined")) return;

  try {
    await pool.query(
      `update friendships set status = $1, responded_at = now()
       where student_id = $2 and friend_id = $3 and status = 'pending'`,
      [decision, requesterId, viewerId],
    );
  } catch (err) {
    console.error("respondFriendAction", err);
  }
  revalidateApp();
}

export async function joinCommunityAction(formData: FormData): Promise<void> {
  const viewerId = await requireViewerId();
  const communityId = toInt(formData.get("community_id"));
  if (communityId === null) return;
  try {
    await pool.query(
      `insert into community_members (community_id, student_id)
       values ($1, $2)
       on conflict (community_id, student_id) do nothing`,
      [communityId, viewerId],
    );
  } catch (err) {
    console.error("joinCommunityAction", err);
  }
  revalidateApp();
}

export async function leaveCommunityAction(formData: FormData): Promise<void> {
  const viewerId = await requireViewerId();
  const communityId = toInt(formData.get("community_id"));
  if (communityId === null) return;
  try {
    await pool.query("delete from community_members where community_id = $1 and student_id = $2", [
      communityId,
      viewerId,
    ]);
  } catch (err) {
    console.error("leaveCommunityAction", err);
  }
  revalidateApp();
}
