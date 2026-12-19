import { pool } from "../db";
import type { CommentRow, FeedPost } from "../types";

/*
 * Potongan SELECT yang sama dipakai feed, profil, komunitas, dan detail post.
 * $1 selalu student_id penonton (viewer) untuk kolom "liked".
 * Jumlah like/komentar dihitung lewat subquery supaya tidak perlu GROUP BY yang bikin ribet.
 */
const POST_SELECT = `
  select p.post_id, p.content, p.created_at,
         s.student_id as author_id, s.username, s.full_name,
         c.community_id, c.name as community_name,
         (select count(*)::int from likes l where l.post_id = p.post_id) as like_count,
         (select count(*)::int from comments k where k.post_id = p.post_id) as comment_count,
         exists (select 1 from likes l where l.post_id = p.post_id and l.student_id = $1) as liked
  from posts p
  join students s on s.student_id = p.student_id
  left join communities c on c.community_id = p.community_id
`;

export async function getFeedPosts(viewerId: number, limit = 12): Promise<FeedPost[]> {
  const { rows } = await pool.query<FeedPost>(
    `${POST_SELECT} order by p.created_at desc, p.post_id desc limit $2`,
    [viewerId, limit],
  );
  return rows;
}

export async function countPosts(): Promise<number> {
  const { rows } = await pool.query<{ total: number }>("select count(*)::int as total from posts");
  return rows[0].total;
}

export async function getCommunityPosts(viewerId: number, communityId: number): Promise<FeedPost[]> {
  const { rows } = await pool.query<FeedPost>(
    `${POST_SELECT} where p.community_id = $2 order by p.created_at desc, p.post_id desc`,
    [viewerId, communityId],
  );
  return rows;
}

export async function getStudentPosts(viewerId: number, studentId: number): Promise<FeedPost[]> {
  const { rows } = await pool.query<FeedPost>(
    `${POST_SELECT} where p.student_id = $2 order by p.created_at desc, p.post_id desc`,
    [viewerId, studentId],
  );
  return rows;
}

export async function getPost(viewerId: number, postId: number): Promise<FeedPost | null> {
  const { rows } = await pool.query<FeedPost>(`${POST_SELECT} where p.post_id = $2`, [viewerId, postId]);
  return rows[0] ?? null;
}

export async function getComments(postId: number): Promise<CommentRow[]> {
  const { rows } = await pool.query<CommentRow>(
    `select k.comment_id, k.content, k.created_at, s.student_id, s.username, s.full_name
     from comments k
     join students s on s.student_id = k.student_id
     where k.post_id = $1
     order by k.created_at asc, k.comment_id asc`,
    [postId],
  );
  return rows;
}
