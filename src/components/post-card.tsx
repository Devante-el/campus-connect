import Link from "next/link";
import { toggleLikeAction } from "@/lib/actions";
import { timeAgo } from "@/lib/format";
import type { FeedPost } from "@/lib/types";
import { Avatar } from "./avatar";
import { DeletePostButton } from "./delete-post-button";
import { Icon } from "./icons";

/*
 * Satu kartu post, dipakai di feed, komunitas, profil, dan detail post.
 * embedded = baris di dalam sheet feed (tanpa kartu/kotak sendiri).
 * Tombol like = form -> server action; state "Disukai" tampil dengan ikon hati terisi dan chip aktif.
 */
export function PostCard({
  post,
  viewerId,
  embedded = false,
}: {
  post: FeedPost;
  viewerId: number;
  embedded?: boolean;
}) {
  const own = post.author_id === viewerId;
  const author = { student_id: post.author_id, username: post.username, full_name: post.full_name };
  const createdAt = new Date(post.created_at);
  const shell = embedded
    ? "flex flex-col gap-4 border-t border-line px-5 py-5 sm:px-6"
    : "card flex flex-col gap-4 p-5 sm:p-6";

  return (
    <article className={shell}>
      <header className="flex items-start gap-3">
        <Link
          href={`/profile/${post.username}`}
          aria-label={`Lihat profil ${post.full_name}`}
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-full"
        >
          <Avatar student={author} size="md" />
        </Link>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <Link
              href={`/profile/${post.username}`}
              className="inline-flex min-h-6 items-center text-[15px] font-semibold leading-tight text-ink hover:underline hover:underline-offset-2"
            >
              {post.full_name}
            </Link>
            <span className="hidden font-mono text-[11.5px] text-ink-muted sm:inline">@{post.username}</span>
          </div>
          <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[11px] text-ink-muted">
            <time dateTime={createdAt.toISOString()}>{timeAgo(createdAt)}</time>
          </div>
        </div>

        {post.community_id !== null && post.community_name ? (
          <Link
            href={`/communities/${post.community_id}`}
            className="badge badge-soft shrink-0 hover:underline hover:underline-offset-2"
          >
            {post.community_name}
          </Link>
        ) : null}
      </header>

      <p className="whitespace-pre-line text-[15px] leading-[1.6] text-ink">{post.content}</p>

      <footer className="flex flex-wrap items-center gap-1.5 border-t border-line pt-3">
        <form action={toggleLikeAction}>
          <input type="hidden" name="post_id" value={post.post_id} />
          <button
            type="submit"
            aria-pressed={post.liked}
            className={`chip gap-1.5 ${post.liked ? "chip-on" : ""}`}
          >
            <Icon name={post.liked ? "heart-filled" : "heart"} size={16} />
            <span className="text-xs font-semibold tabular-nums">{post.like_count}</span>
            <span>{post.liked ? "Disukai" : "Suka"}</span>
          </button>
        </form>

        <Link
          href={`/posts/${post.post_id}`}
          className="chip gap-1.5"
          aria-label={`${post.comment_count} komentar, buka detail postingan`}
        >
          <Icon name="comment" size={16} />
          <span className="text-xs font-semibold tabular-nums">{post.comment_count}</span>
          <span className="hidden sm:inline">Lihat komentar</span>
        </Link>

        {own ? (
          <div className="ml-auto">
            <DeletePostButton postId={post.post_id} />
          </div>
        ) : null}
      </footer>
    </article>
  );
}
