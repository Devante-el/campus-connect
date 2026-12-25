import Link from "next/link";
import { EmptyState } from "@/components/empty-state";
import { PageGrid, PageHeader } from "@/components/page-grid";
import { PostCard } from "@/components/post-card";
import { PostComposer } from "@/components/post-composer";
import {
  CommunityRows,
  IncomingRequestRows,
  RailTitle,
} from "@/components/rail";
import { getCommunities } from "@/lib/queries/communities";
import { getIncomingRequests } from "@/lib/queries/friends";
import { countPosts, getFeedPosts } from "@/lib/queries/posts";
import { requireViewer } from "@/lib/session";

const PAGE_STEP = 12;
const MAX_LIMIT = 60;

export default async function FeedPage({
  searchParams,
}: {
  searchParams: Promise<{ limit?: string }>;
}) {
  const viewer = await requireViewer();
  const sp = await searchParams;
  const requested = Number(sp.limit);
  const limit =
    Number.isInteger(requested) && requested > 0
      ? Math.min(requested, MAX_LIMIT)
      : PAGE_STEP;

  const [posts, total, communities, incoming] = await Promise.all([
    getFeedPosts(viewer.student_id, limit),
    countPosts(),
    getCommunities(viewer.student_id),
    getIncomingRequests(viewer.student_id),
  ]);

  const hasMore = posts.length < total && limit < MAX_LIMIT;
  const nextLimit = Math.min(limit + PAGE_STEP, MAX_LIMIT);

  return (
    <PageGrid
      main={
        <>
          <PageHeader
            title="Untuk Kamu"
            right={
              <span className="font-mono text-[11px] text-ink-muted">
                @{viewer.username}
              </span>
            }
          />

          <div className="sheet">
            <span className="stripe" aria-hidden="true" />
            <PostComposer
              viewer={viewer}
              communities={communities.map((c) => ({
                community_id: c.community_id,
                name: c.name,
              }))}
              embedded
            />

            {posts.length === 0 ? (
              <div className="p-5 sm:p-6">
                <EmptyState
                  icon="home"
                  title="Belum ada postingan"
                  body="Jadilah yang pertama menulis di feed kampus."
                />
              </div>
            ) : (
              <section aria-label="Postingan terbaru" className="flex flex-col">
                {posts.map((post) => (
                  <PostCard
                    key={post.post_id}
                    post={post}
                    viewerId={viewer.student_id}
                    embedded
                  />
                ))}
              </section>
            )}
          </div>

          {posts.length > 0 ? (
            <div className="flex flex-col items-center gap-2 pt-2">
              {hasMore ? (
                <Link
                  href={`/?limit=${nextLimit}`}
                  className="btn btn-secondary"
                >
                  Muat lebih banyak
                </Link>
              ) : null}
              <p className="font-mono text-[11px] text-ink-muted">
                Menampilkan {posts.length} dari {total} postingan.
              </p>
            </div>
          ) : null}
        </>
      }
      aside={
        <>
          <section className="rail-card p-5" aria-label="Komunitas">
            <RailTitle
              title="Komunitas"
              link={{ href: "/communities", label: "Lihat semua" }}
            />
            <CommunityRows communities={communities} />
          </section>

          <section className="rail-card p-5" aria-label="Permintaan teman">
            <RailTitle
              title="Permintaan teman"
              link={{ href: "/friends", label: "Kelola" }}
            />
            {incoming.length === 0 ? (
              <p className="mt-3 text-[13px] text-ink-muted">
                Belum ada permintaan masuk.
              </p>
            ) : (
              <IncomingRequestRows requests={incoming.slice(0, 3)} />
            )}
          </section>
        </>
      }
    />
  );
}
