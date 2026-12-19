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
          <header className="space-y-1">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-medium text-ink-muted hover:text-ink"
            >
              <Icon name="arrow-left" size={16} />
              Kembali ke feed
            </Link>
            <h1 className="font-display text-[26px] font-bold leading-tight tracking-tight text-ink">Postingan</h1>
          </header>

          <PostCard post={post} viewerId={viewer.student_id} />

          <section className="card p-4 sm:p-5" aria-labelledby="komentar-title">
            <h2 id="komentar-title" className="font-display text-base font-bold text-ink">
              Komentar <span className="font-mono text-xs font-medium text-ink-muted">{comments.length}</span>
            </h2>

            {comments.length === 0 ? (
              <p className="mt-3 text-sm text-ink-muted">Belum ada komentar. Tulis komentar pertama.</p>
            ) : (
              <ul className="mt-3 divide-y divide-line">
                {comments.map((c) => (
                  <li key={c.comment_id} className="flex items-start gap-3 py-3 first:pt-0">
                    <Link href={`/profile/${c.username}`} aria-label={`Lihat profil ${c.full_name}`} className="rounded-full">
                      <Avatar student={{ student_id: c.student_id, full_name: c.full_name }} size="sm" />
                    </Link>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                        <Link
                          href={`/profile/${c.username}`}
                          className="text-sm font-semibold text-ink hover:underline hover:underline-offset-2"
                        >
                          {c.full_name}
                        </Link>
                        <span className="font-mono text-[11px] text-ink-muted">@{c.username}</span>
                        <span className="text-[11px] text-ink-muted">{timeAgo(new Date(c.created_at))}</span>
                      </div>
                      <p className="mt-1 whitespace-pre-line text-sm leading-relaxed text-ink">{c.content}</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-4 border-t border-line pt-4">
              <CommentForm postId={post.post_id} />
            </div>
          </section>
        </>
      }
      aside={
        author ? (
          <section className="card p-4" aria-label="Tentang penulis">
            <h2 className="font-display text-[15px] font-bold text-ink">Tentang penulis</h2>
            <div className="mt-3 flex items-start gap-3">
              <Avatar student={author} />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-ink">{author.full_name}</p>
                <p className="truncate font-mono text-[11px] text-ink-muted">@{author.username}</p>
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">{author.bio ?? "Belum ada bio."}</p>
            <Link href={`/profile/${author.username}`} className="btn btn-secondary btn-sm mt-3 w-full">
              Lihat profil
            </Link>
          </section>
        ) : undefined
      }
    />
  );
}
