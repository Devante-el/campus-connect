import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Avatar } from "@/components/avatar";
import { CommentForm } from "@/components/comment-form";
import { Icon } from "@/components/icons";
import { PageGrid } from "@/components/page-grid";
import { PostCard } from "@/components/post-card";
import { timeAgo } from "@/lib/format";
import { getComments, getPost } from "@/lib/queries/posts";
import { getStudentByUsername } from "@/lib/queries/students";
import { requireViewer } from "@/lib/session";

export const metadata: Metadata = { title: "Postingan" };

export default async function PostDetailPage({ params }: { params: Promise<{ post_id: string }> }) {
  const { post_id } = await params;
  const id = Number(post_id);
  const viewer = await requireViewer();
  if (!Number.isInteger(id)) notFound();

  const post = await getPost(viewer.student_id, id);
  if (!post) notFound();

  const [comments, author] = await Promise.all([getComments(id), getStudentByUsername(post.username)]);

  return (
    <PageGrid
      main={
        <>
          <header>
            <Link
              href="/"
              className="inline-flex min-h-11 items-center gap-2 rounded-full px-1 text-[12.5px] font-medium text-ink-muted hover:text-ink"
            >
              <Icon name="arrow-left" size={16} />
              Kembali ke feed
            </Link>
          </header>

          <PostCard post={post} viewerId={viewer.student_id} />

          <section className="card p-5 sm:p-6" aria-labelledby="komentar-title">
            <h2 id="komentar-title" className="font-display text-[17px] font-semibold text-ink">
              Komentar{" "}
              <span className="font-body text-[12px] font-medium tabular-nums text-ink-muted">
                {comments.length}
              </span>
            </h2>

            {comments.length === 0 ? (
              <p className="mt-4 text-[13px] text-ink-muted">Belum ada komentar. Tulis komentar pertama.</p>
            ) : (
              <ul className="mt-4 flex flex-col gap-3">
                {comments.map((c) => (
                  <li key={c.comment_id} className="flex items-start gap-3 rounded-[16px] bg-[var(--tile)] p-4">
                    <Link
                      href={`/profile/${c.username}`}
                      aria-label={`Lihat profil ${c.full_name}`}
                      className="inline-flex size-11 items-center justify-center rounded-full"
                    >
                      <Avatar student={{ student_id: c.student_id, full_name: c.full_name }} size="sm" />
                    </Link>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                        <Link
                          href={`/profile/${c.username}`}
                          className="inline-flex min-h-6 items-center text-[13.5px] font-semibold text-ink hover:underline"
                        >
                          {c.full_name}
                        </Link>
                        <span className="font-mono text-[11px] text-ink-muted">@{c.username}</span>
                        <span className="font-mono text-[11px] text-ink-muted">{timeAgo(new Date(c.created_at))}</span>
                      </div>
                      <p className="mt-1 whitespace-pre-line text-[13.5px] leading-relaxed text-ink">{c.content}</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-5">
              <CommentForm
                postId={post.post_id}
                viewer={{ student_id: viewer.student_id, full_name: viewer.full_name }}
              />
            </div>
          </section>
        </>
      }
      aside={
        author ? (
          <section className="rail-card p-5" aria-label="Tentang penulis">
            <h2 className="font-display text-[15px] font-semibold text-ink">Tentang penulis</h2>
            <div className="mt-3 flex items-start gap-3">
              <Avatar student={author} size="md" />
              <div className="min-w-0">
                <p className="truncate text-[13.5px] font-semibold text-ink">{author.full_name}</p>
                <p className="truncate font-mono text-[11px] text-ink-muted">@{author.username}</p>
              </div>
            </div>
            <p className="mt-3 text-[13px] leading-relaxed text-ink-muted">{author.bio ?? "Belum ada bio."}</p>
            <Link href={`/profile/${author.username}`} className="btn btn-secondary mt-4 w-full">
              Lihat profil
            </Link>
          </section>
        ) : undefined
      }
    />
  );
}
