"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { pool } from "./db";
import { VIEWER_COOKIE } from "./session";
import type { ActionState } from "./types";

/* Semua aksi di bawah butuh viewer yang benar-benar ada di tabel students. */
async function requireViewerId(): Promise<number> {
  const jar = await cookies();
  const id = Number(jar.get(VIEWER_COOKIE)?.value);
  if (!Number.isInteger(id)) throw new Error("Belum masuk sebagai mahasiswa.");
  const { rowCount } = await pool.query("select 1 from students where student_id = $1", [id]);
  if (!rowCount) throw new Error("Mahasiswa tidak ditemukan.");
  return id;
}

/* Semua halaman di bawah root memakai data yang berubah, jadi revalidate semuanya. */
function revalidateApp(): void {
  revalidatePath("/", "layout");
}

function toInt(value: FormDataEntryValue | null): number | null {
  const n = Number(value);
  return Number.isInteger(n) ? n : null;
}

export async function loginAction(formData: FormData): Promise<void> {
  const id = toInt(formData.get("student_id"));
  if (id === null) redirect("/login");
  const { rowCount } = await pool.query("select 1 from students where student_id = $1", [id]);
  if (!rowCount) redirect("/login");

  const jar = await cookies();
  jar.set(VIEWER_COOKIE, String(id), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  redirect("/");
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
