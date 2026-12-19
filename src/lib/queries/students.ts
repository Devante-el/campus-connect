import { pool } from "../db";
import type { JoinedCommunity, PersonLite, ProfileStats, Relation, Student } from "../types";

const PUBLIC_COLUMNS = "student_id, username, full_name, bio, created_at";

export async function getAllStudents(): Promise<Student[]> {
  const { rows } = await pool.query<Student>(`select ${PUBLIC_COLUMNS} from students order by full_name`);
  return rows;
}

export async function getStudentByUsername(username: string): Promise<Student | null> {
  const { rows } = await pool.query<Student>(`select ${PUBLIC_COLUMNS} from students where username = $1`, [username]);
  return rows[0] ?? null;
}

/*
 * Lima angka profil dalam satu query. Tiap angka = satu subquery ke tabel yang beda,
 * jadi tidak perlu 5 round-trip ke database.
 */
export async function getProfileStats(studentId: number): Promise<ProfileStats> {
  const { rows } = await pool.query<ProfileStats>(
    `select
       (select count(*)::int from posts where student_id = $1) as posts,
       (select count(*)::int from comments where student_id = $1) as comments,
       (select count(*)::int from likes l join posts p on p.post_id = l.post_id where p.student_id = $1) as likes,
       (select count(*)::int from friendships
          where status = 'accepted' and (student_id = $1 or friend_id = $1)) as friends,
       (select count(*)::int from community_members where student_id = $1) as communities`,
    [studentId],
  );
  return rows[0];
}

/* Status relasi antara viewer dan target, dua arah: kita -> dia (out) dan dia -> kita (in). */
export async function getRelation(viewerId: number, targetId: number): Promise<Relation> {
  const { rows } = await pool.query<Relation>(
    `select
       (select status from friendships where student_id = $1 and friend_id = $2) as out_status,
       (select status from friendships where student_id = $2 and friend_id = $1) as in_status`,
    [viewerId, targetId],
  );
  return rows[0] ?? { out_status: null, in_status: null };
}

/* Daftar teman (status accepted), dua arah. CASE memilih "orang lain" dari tiap baris pertemanan. */
export async function getStudentFriends(studentId: number): Promise<PersonLite[]> {
  const { rows } = await pool.query<PersonLite>(
    `select s.student_id, s.username, s.full_name
     from friendships f
     join students s
       on s.student_id = case when f.student_id = $1 then f.friend_id else f.student_id end
     where f.status = 'accepted' and (f.student_id = $1 or f.friend_id = $1)
     order by s.full_name`,
    [studentId],
  );
  return rows;
}

export async function getStudentCommunities(studentId: number): Promise<JoinedCommunity[]> {
  const { rows } = await pool.query<JoinedCommunity>(
    `select c.community_id, c.name, m.role
     from community_members m
     join communities c on c.community_id = m.community_id
     where m.student_id = $1
     order by c.name`,
    [studentId],
  );
  return rows;
}
