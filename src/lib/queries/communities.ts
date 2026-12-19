import { pool } from "../db";
import type { CommunityMember, CommunitySummary } from "../types";

const COMMUNITY_SELECT = `
  select c.community_id, c.name, c.description,
         (select count(*)::int from community_members m where m.community_id = c.community_id) as member_count,
         exists (select 1 from community_members m
                 where m.community_id = c.community_id and m.student_id = $1) as joined,
         u.username as admin_username
  from communities c
  left join students u on u.student_id = c.created_by
`;

/* Daftar komunitas; bisa difilter pencarian nama/deskripsi dan "hanya yang diikuti". */
export async function getCommunities(
  viewerId: number,
  opts: { q?: string; onlyJoined?: boolean } = {},
): Promise<CommunitySummary[]> {
  const params: unknown[] = [viewerId];
  const where: string[] = [];

  if (opts.q) {
    params.push(`%${opts.q}%`);
    where.push(`(c.name ilike $${params.length} or c.description ilike $${params.length})`);
  }
  if (opts.onlyJoined) {
    where.push("exists (select 1 from community_members mm where mm.community_id = c.community_id and mm.student_id = $1)");
  }

  const sql = `${COMMUNITY_SELECT}
    ${where.length > 0 ? "where " + where.join(" and ") : ""}
    order by c.community_id`;
  const { rows } = await pool.query<CommunitySummary>(sql, params);
  return rows;
}

export async function getCommunityCounts(viewerId: number): Promise<{ total: number; joined: number }> {
  const { rows } = await pool.query<{ total: number; joined: number }>(
    `select
       (select count(*)::int from communities) as total,
       (select count(*)::int from community_members where student_id = $1) as joined`,
    [viewerId],
  );
  return rows[0];
}

export async function getCommunity(viewerId: number, communityId: number): Promise<CommunitySummary | null> {
  const { rows } = await pool.query<CommunitySummary>(`${COMMUNITY_SELECT} where c.community_id = $2`, [
    viewerId,
    communityId,
  ]);
  return rows[0] ?? null;
}

export async function getCommunityMembers(communityId: number): Promise<CommunityMember[]> {
  const { rows } = await pool.query<CommunityMember>(
    `select s.student_id, s.username, s.full_name, m.role, m.joined_at
     from community_members m
     join students s on s.student_id = m.student_id
     where m.community_id = $1
     order by (m.role = 'admin') desc, s.full_name`,
    [communityId],
  );
  return rows;
}
