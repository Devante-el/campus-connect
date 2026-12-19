import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Avatar } from "@/components/avatar";
import { communityIcon, communityTone } from "@/components/community-look";
import { EmptyState } from "@/components/empty-state";
import { ProfileFriendAction } from "@/components/friend-actions";
import { Icon } from "@/components/icons";
import { PageGrid } from "@/components/page-grid";
import { PostCard } from "@/components/post-card";
import { RailTitle } from "@/components/rail";
import { monthYear } from "@/lib/format";
import { getStudentPosts } from "@/lib/queries/posts";
import {
  getProfileStats,
  getRelation,
  getStudentByUsername,
  getStudentCommunities,
  getStudentFriends,
} from "@/lib/queries/students";
import { requireViewer } from "@/lib/session";

export const metadata: Metadata = { title: "Profil" };

export default async function ProfilePage({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params;
  const viewer = await requireViewer();

  const student = await getStudentByUsername(username);
  if (!student) notFound();

  const isSelf = student.student_id === viewer.student_id;
  const [stats, relation, posts, friends, communities] = await Promise.all([
    getProfileStats(student.student_id),
    isSelf
      ? Promise.resolve({ out_status: null, in_status: null })
      : getRelation(viewer.student_id, student.student_id),
    getStudentPosts(viewer.student_id, student.student_id),
    getStudentFriends(student.student_id),
    getStudentCommunities(student.student_id),
  ]);

  const statItems = [
    { label: "Postingan", value: stats.posts },
    { label: "Komentar", value: stats.comments },
    { label: "Like diterima", value: stats.likes },
    { label: "Teman", value: stats.friends },
    { label: "Komunitas", value: stats.communities },
  ];

  return (
    <PageGrid
      main={
        <>
          <section className="card p-5 sm:p-6" aria-labelledby="profile-name">
            <div className="flex flex-wrap items-start gap-4">
              <Avatar student={student} size="lg" />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 id="profile-name" className="font-display text-[22px] font-bold leading-tight tracking-tight text-ink">
                    {student.full_name}
                  </h1>
                  {isSelf ? <span className="badge badge-soft">Profilmu</span> : null}
                </div>
                <p className="font-mono text-xs text-ink-muted">@{student.username}</p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-ink-muted">
                  <Icon name="calendar" size={14} />
                  Bergabung sejak {monthYear(new Date(student.created_at))}
                </p>
              </div>
              {!isSelf ? (
                <div className="w-full sm:w-auto">
                  <ProfileFriendAction
                    targetId={student.student_id}
                    outStatus={relation.out_status}
                    inStatus={relation.in_status}
                  />
                </div>
              ) : null}
            </div>
            <p className="mt-4 max-w-[60ch] whitespace-pre-line text-sm leading-relaxed text-ink">
              {student.bio ?? "Belum ada bio."}
            </p>
          </section>

          <section className="card p-4 sm:p-5" aria-label="Statistik profil">
            <dl className="grid grid-cols-3 gap-x-3 gap-y-4 sm:grid-cols-5">
              {statItems.map((item) => (
                <div key={item.label}>
                  <dt className="text-xs leading-snug text-ink-muted">{item.label}</dt>
                  <dd className="mt-0.5 font-display text-xl font-bold tabular-nums text-ink">{item.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-label="Postingan" className="space-y-4">
            <h2 className="font-display text-lg font-bold text-ink">Postingan</h2>
            {posts.length === 0 ? (
              <EmptyState
                icon="home"
                title="Belum ada postingan"
                body={isSelf ? "Mulai dari feed kampus dengan menulis sesuatu." : undefined}
              />
            ) : (
              posts.map((post) => <PostCard key={post.post_id} post={post} viewerId={viewer.student_id} />)
            )}
          </section>
        </>
      }
      aside={
        <>
          <section className="card p-4" aria-label="Teman">
            <RailTitle
              title={`Teman (${friends.length})`}
              link={isSelf ? { href: "/friends", label: "Kelola" } : undefined}
            />
            {friends.length === 0 ? (
              <p className="mt-3 text-sm text-ink-muted">Belum punya teman.</p>
            ) : (
              <ul className="mt-2 space-y-0.5">
                {friends.map((f) => (
                  <li key={f.student_id}>
                    <Link
                      href={`/profile/${f.username}`}
                      className="flex min-h-11 items-center gap-2.5 rounded-xl px-1.5 py-1 transition-colors hover:bg-surface-2"
                    >
                      <Avatar student={f} size="sm" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium text-ink">{f.full_name}</span>
                        <span className="block truncate font-mono text-[11px] text-ink-muted">@{f.username}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="card p-4" aria-label="Komunitas yang diikuti">
            <RailTitle title="Komunitas" link={{ href: "/communities", label: "Jelajahi" }} />
            {communities.length === 0 ? (
              <p className="mt-3 text-sm text-ink-muted">Belum bergabung ke komunitas.</p>
            ) : (
              <ul className="mt-2 space-y-0.5">
                {communities.map((c) => (
                  <li key={c.community_id}>
                    <Link
                      href={`/communities/${c.community_id}`}
                      className="flex min-h-11 items-center gap-2.5 rounded-xl px-1.5 py-1 transition-colors hover:bg-surface-2"
                    >
                      <span className={`icon-tile size-8 rounded-lg tone-${communityTone(c.community_id)}`} aria-hidden="true">
                        <Icon name={communityIcon(c.community_id)} size={16} />
                      </span>
                      <span className="min-w-0 flex-1 truncate text-sm font-medium text-ink">{c.name}</span>
                      {c.role === "admin" ? <span className="badge badge-soft">Admin</span> : null}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </>
      }
    />
  );
}
