import { pool } from "../db";
import type { FriendRequestRow, SearchStudent, PersonLite } from "../types";

export async function getIncomingRequests(viewerId: number): Promise<FriendRequestRow[]> {
  const { rows } = await pool.query<FriendRequestRow>(
    `select s.student_id, s.username, s.full_name, f.created_at
     from friendships f
     join students s on s.student_id = f.student_id
     where f.friend_id = $1 and f.status = 'pending'
     order by f.created_at desc`,
    [viewerId],
  );
  return rows;
}

export async function getOutgoingRequests(viewerId: number): Promise<FriendRequestRow[]> {
  const { rows } = await pool.query<FriendRequestRow>(
    `select s.student_id, s.username, s.full_name, f.created_at
     from friendships f
     join students s on s.student_id = f.friend_id
     where f.student_id = $1 and f.status = 'pending'
     order by f.created_at desc`,
    [viewerId],
  );
  return rows;
}

/*
 * Cari mahasiswa berdasarkan nama atau username (ILIKE = case-insensitive).
 * Tiap hasil membawa status relasi dua arah supaya tombol aksinya tepat.
 */
export async function searchStudents(viewerId: number, q: string): Promise<SearchStudent[]> {
  const { rows } = await pool.query<SearchStudent>(
    `select s.student_id, s.username, s.full_name,
       (select status from friendships where student_id = $1 and friend_id = s.student_id) as out_status,
       (select status from friendships where student_id = s.student_id and friend_id = $1) as in_status
     from students s
     where s.student_id <> $1
       and (s.username ilike $2 or s.full_name ilike $2)
     order by s.full_name
     limit 10`,
    [viewerId, `%${q}%`],
  );
  return rows;
}

/* Saran "Kenali Mahasiswa": belum berteman dan tidak ada permintaan pending dua arah. */
export async function getSuggestions(viewerId: number, limit = 4): Promise<PersonLite[]> {
  const { rows } = await pool.query<PersonLite>(
    `select s.student_id, s.username, s.full_name
     from students s
     where s.student_id <> $1
       and not exists (
         select 1 from friendships f
         where (f.student_id = $1 and f.friend_id = s.student_id and f.status in ('pending', 'accepted'))
            or (f.friend_id = $1 and f.student_id = s.student_id and f.status in ('pending', 'accepted'))
       )
     order by s.full_name
     limit $2`,
    [viewerId, limit],
  );
  return rows;
}
