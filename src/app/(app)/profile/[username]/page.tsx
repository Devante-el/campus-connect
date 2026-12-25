import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Avatar } from "@/components/avatar";
import { communityIcon, communityToneClass } from "@/components/community-look";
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
          <section className="card overflow-hidden" aria-labelledby="profile-name">
            <span
              className="stripe [--stripe-h:4rem] sm:[--stripe-h:5rem]"
              aria-hidden="true"
            />
            <div className="p-4 sm:p-6">
              <div className="flex items-center gap-4 sm:items-start">
                <Avatar student={student} size="lg" ring />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h1
                      id="profile-name"
                      className="font-display text-[25px] font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-[28px]"
                    >
                      {student.full_name}
                    </h1>
                    {isSelf ? <span className="badge badge-soft">Profilmu</span> : null}
                  </div>
                  <p className="font-mono text-[12px] text-ink-muted">@{student.username}</p>
                </div>
                {!isSelf ? (
                  <div className="shrink-0">
                    <ProfileFriendAction
                      targetId={student.student_id}
                      outStatus={relation.out_status}
                      inStatus={relation.in_status}
                    />
                  </div>
                ) : null}
              </div>

              <p className="mt-4 whitespace-pre-line text-[14px] leading-relaxed text-ink">
                {student.bio ?? "Belum ada bio."}
              </p>

              <p className="mt-3 flex items-center gap-1.5 text-[12px] text-ink-muted">
                <Icon name="calendar" size={14} />
                Bergabung sejak {monthYear(new Date(student.created_at))}
              </p>

              <dl className="mt-4 grid grid-cols-3 gap-2 border-t border-line pt-4 sm:grid-cols-5">
                {statItems.map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col rounded-[16px] bg-[var(--tile)] px-3 py-2.5"
                  >
                    <dt className="order-2 text-[11px] leading-snug text-ink-muted">{item.label}</dt>
                    <dd className="order-1 font-display text-[19px] font-semibold leading-none tabular-nums text-ink">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          <section aria-label="Postingan" className="flex flex-col gap-4">
            <div className="flex items-baseline gap-2 px-1">
              <h2 className="font-display text-[16px] font-semibold text-ink">Postingan</h2>
              <span className="font-mono text-[12px] tabular-nums text-ink-muted">({posts.length})</span>
            </div>
            {posts.length === 0 ? (
              <EmptyState
                icon="home"
                title="Belum ada postingan"
                body={isSelf ? "Mulai dari feed kampus dengan menulis sesuatu." : undefined}
              />
            ) : (
              <div className="flex flex-col gap-4">
                {posts.map((post) => (
                  <PostCard key={post.post_id} post={post} viewerId={viewer.student_id} />
                ))}
              </div>
            )}
          </section>
        </>
      }
      aside={
        <>
          <section className="rail-card p-5" aria-label="Teman">
            <RailTitle
              title={`Teman (${friends.length})`}
              link={isSelf ? { href: "/friends", label: "Kelola" } : undefined}
            />
            {friends.length === 0 ? (
              <p className="mt-3 text-[13px] text-ink-muted">Belum punya teman.</p>
            ) : (
              <ul className="mt-2 flex flex-col">
                {friends.map((f) => (
                  <li key={f.student_id}>
                    <Link
                      href={`/profile/${f.username}`}
                      className="flex min-h-11 items-center gap-3 rounded-[12px] px-2 py-2 transition-colors hover:bg-surface-3"
                    >
                      <Avatar student={f} size="md" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[13.5px] font-semibold text-ink">{f.full_name}</span>
                        <span className="block truncate font-mono text-[11px] text-ink-muted">@{f.username}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="rail-card p-5" aria-label="Komunitas yang diikuti">
            <RailTitle title="Komunitas" link={{ href: "/communities", label: "Jelajahi" }} />
            {communities.length === 0 ? (
              <p className="mt-3 text-[13px] text-ink-muted">Belum bergabung ke komunitas.</p>
            ) : (
              <ul className="mt-2 flex flex-col">
                {communities.map((c) => (
                  <li key={c.community_id}>
                    <Link
                      href={`/communities/${c.community_id}`}
                      className="flex min-h-11 items-center gap-3 rounded-[12px] px-2 py-2 transition-colors hover:bg-surface-3"
                    >
                      <span
                        className={`icon-tile size-9 ${communityToneClass(c.community_id)}`}
                        aria-hidden="true"
                      >
                        <Icon name={communityIcon(c.community_id)} size={16} />
                      </span>
                      <span className="min-w-0 flex-1 truncate text-[13.5px] font-semibold text-ink">{c.name}</span>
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
