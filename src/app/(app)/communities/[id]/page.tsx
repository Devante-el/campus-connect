import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Avatar } from "@/components/avatar";
import { communityIcon, communityToneClass } from "@/components/community-look";
import { EmptyState } from "@/components/empty-state";
import { Icon } from "@/components/icons";
import { JoinLeaveButton } from "@/components/join-leave-button";
import { PageGrid } from "@/components/page-grid";
import { PostCard } from "@/components/post-card";
import { PostComposer } from "@/components/post-composer";
import { getCommunity, getCommunityMembers } from "@/lib/queries/communities";
import { getCommunityPosts } from "@/lib/queries/posts";
import { requireViewer } from "@/lib/session";

export const metadata: Metadata = { title: "Komunitas" };

export default async function CommunityDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id: rawId } = await params;
  const id = Number(rawId);
  const viewer = await requireViewer();
  if (!Number.isInteger(id)) notFound();

  const community = await getCommunity(viewer.student_id, id);
  if (!community) notFound();

  const [members, posts] = await Promise.all([
    getCommunityMembers(id),
    getCommunityPosts(viewer.student_id, id),
  ]);

  return (
    <PageGrid
      main={
        <>
          <Link
            href="/communities"
            className="inline-flex min-h-11 items-center gap-2 rounded-full px-1 text-[12.5px] font-medium text-ink-muted hover:text-ink"
          >
            <Icon name="arrow-left" size={16} />
            Semua komunitas
          </Link>

          <section className="card overflow-hidden" aria-labelledby="community-title">
            <span className="stripe [--stripe-h:5rem] sm:[--stripe-h:6rem]" aria-hidden="true" />
            <div className="flex flex-col gap-4 p-4 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex min-w-0 items-start gap-3">
                  <span
                    className={`grid size-14 shrink-0 place-items-center rounded-full ${communityToneClass(community.community_id)}`}
                    aria-hidden="true"
                  >
                    <Icon name={communityIcon(community.community_id)} size={26} />
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h1
                        id="community-title"
                        className="font-display text-[23px] font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-[26px]"
                      >
                        {community.name}
                      </h1>
                      {community.joined ? <span className="badge badge-soft">Anggota</span> : null}
                    </div>
                    <p className="mt-1 text-[12px] text-ink-muted">
                      {community.member_count} anggota
                      {community.admin_username ? ` • Admin @${community.admin_username}` : ""}
                    </p>
                  </div>
                </div>
                <JoinLeaveButton communityId={community.community_id} joined={community.joined} />
              </div>
              <p className="text-[14px] leading-relaxed text-ink">{community.description}</p>
            </div>
          </section>

          {community.joined ? (
            <PostComposer
              viewer={viewer}
              lockedCommunity={{ community_id: community.community_id, name: community.name }}
            />
          ) : (
            <p className="card p-5 text-[13.5px] leading-relaxed text-ink-muted">
              Gabung dulu ke komunitas ini untuk mulai menulis postingan di sini.
            </p>
          )}

          {posts.length === 0 ? (
            <EmptyState
              icon={communityIcon(community.community_id)}
              title="Belum ada postingan di komunitas ini"
              body={community.joined ? "Mulai dengan menulis post pertama lewat form di atas." : undefined}
            />
          ) : (
            <section aria-label="Postingan komunitas" className="flex flex-col gap-4">
              {posts.map((post) => (
                <PostCard key={post.post_id} post={post} viewerId={viewer.student_id} />
              ))}
            </section>
          )}
        </>
      }
      aside={
        <section className="card p-5" aria-label="Anggota komunitas">
          <h2 className="font-display text-[15px] font-semibold leading-tight text-ink">
            Anggota{" "}
            <span className="font-body text-[12px] font-medium tabular-nums text-ink-muted">{members.length}</span>
          </h2>
          {members.length === 0 ? (
            <p className="mt-3 text-[13px] leading-relaxed text-ink-muted">Belum ada anggota.</p>
          ) : (
            <ul className="mt-2">
              {members.map((m) => (
                <li key={m.student_id}>
                  <Link
                    href={`/profile/${m.username}`}
                    className="flex min-h-11 items-center gap-3 rounded-[12px] px-2 py-1.5 transition-colors hover:bg-surface-3"
                  >
                    <Avatar student={m} size="md" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13.5px] font-semibold text-ink">{m.full_name}</span>
                      <span className="block truncate font-mono text-[11px] text-ink-muted">@{m.username}</span>
                    </span>
                    {m.role === "admin" ? <span className="badge badge-soft shrink-0">Admin</span> : null}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      }
    />
  );
}
