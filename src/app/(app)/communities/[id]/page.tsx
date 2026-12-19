import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Avatar } from "@/components/avatar";
import { communityIcon } from "@/components/community-look";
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
            className="inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-medium text-ink-muted hover:text-ink"
          >
            <Icon name="arrow-left" size={16} />
            Semua komunitas
          </Link>

          <section className="overflow-hidden rounded-2xl bg-primary text-on-primary" aria-labelledby="community-title">
            <div className="p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex min-w-0 items-start gap-3.5">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-on-primary/15" aria-hidden="true">
                    <Icon name={communityIcon(community.community_id)} size={24} />
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h1 id="community-title" className="font-display text-2xl font-bold leading-tight tracking-tight">
                        {community.name}
                      </h1>
                      {community.joined ? <span className="badge badge-contrast">Anggota</span> : null}
                    </div>
                    <p className="mt-1 flex flex-wrap gap-x-2 text-[13px] text-on-primary/80">
                      <span>{community.member_count} anggota</span>
                      {community.admin_username ? (
                        <span>
                          Admin: <span className="font-mono">@{community.admin_username}</span>
                        </span>
                      ) : null}
                    </p>
                  </div>
                </div>
                <JoinLeaveButton communityId={community.community_id} joined={community.joined} inverted />
              </div>
              <p className="mt-4 max-w-[56ch] text-sm leading-relaxed text-on-primary/90">{community.description}</p>
            </div>
          </section>

          {community.joined ? (
            <PostComposer
              viewer={viewer}
              lockedCommunity={{ community_id: community.community_id, name: community.name }}
            />
          ) : (
            <p className="card p-4 text-sm leading-relaxed text-ink-muted">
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
            <section aria-label="Postingan komunitas" className="space-y-4">
              {posts.map((post) => (
                <PostCard key={post.post_id} post={post} viewerId={viewer.student_id} />
              ))}
            </section>
          )}
        </>
      }
      aside={
        <section className="card p-4" aria-label="Anggota komunitas">
          <h2 className="font-display text-[15px] font-bold text-ink">
            Anggota <span className="font-mono text-xs font-medium text-ink-muted">{members.length}</span>
          </h2>
          {members.length === 0 ? (
            <p className="mt-3 text-sm text-ink-muted">Belum ada anggota.</p>
          ) : (
            <ul className="mt-2 space-y-0.5">
              {members.map((m) => (
                <li key={m.student_id}>
                  <Link
                    href={`/profile/${m.username}`}
                    className="flex min-h-11 items-center gap-2.5 rounded-xl px-1.5 py-1 transition-colors hover:bg-surface-2"
                  >
                    <Avatar student={m} size="sm" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-ink">{m.full_name}</span>
                      <span className="block truncate font-mono text-[11px] text-ink-muted">@{m.username}</span>
                    </span>
                    {m.role === "admin" ? <span className="badge badge-soft">Admin</span> : null}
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
