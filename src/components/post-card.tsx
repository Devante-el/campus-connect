import Link from "next/link";
import { toggleLikeAction } from "@/lib/actions";
import { timeAgo } from "@/lib/format";
import type { FeedPost } from "@/lib/types";
import { Avatar } from "./avatar";
import { DeletePostButton } from "./delete-post-button";
import { Icon } from "./icons";

/*
 * Satu kartu post, dipakai di feed, komunitas, profil, dan detail post.
 * Tombol like = form -> server action; state "Disukai" tampil dengan ikon hati terisi dan label teks.
 */
export function PostCard({ post, viewerId }: { post: FeedPost; viewerId: number }) {
  const own = post.author_id === viewerId;
  const author = { student_id: post.author_id, username: post.username, full_name: post.full_name };
  const createdAt = new Date(post.created_at);

  return (
    <article className="card p-4 sm:p-5">
      <header className="flex items-start gap-3">
        <Link href={`/profile/${post.username}`} aria-label={`Lihat profil ${post.full_name}`} className="rounded-full">
          <Avatar student={author} />
        </Link>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <Link
              href={`/profile/${post.username}`}
              className="text-[15px] font-semibold text-ink hover:underline hover:underline-offset-2"
            >
              {post.full_name}
            </Link>
            <span className="font-mono text-xs text-ink-muted">@{post.username}</span>
          </div>
          <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-muted">
            <time dateTime={createdAt.toISOString()}>{timeAgo(createdAt)}</time>
            {post.community_id !== null && post.community_name ? (
              <Link href={`/communities/${post.community_id}`} className="badge badge-neutral hover:text-ink">
                {post.community_name}
              </Link>
            ) : null}
          </div>
        </div>

        {own ? <DeletePostButton postId={post.post_id} /> : null}
      </header>

      <p className="mt-3 whitespace-pre-line text-[15px] leading-relaxed text-ink">{post.content}</p>

      <footer className="mt-4 flex flex-wrap items-center gap-2">
        <form action={toggleLikeAction}>
          <input type="hidden" name="post_id" value={post.post_id} />
          <button type="submit" aria-pressed={post.liked} className={`chip ${post.liked ? "chip-on" : ""}`}>
            <Icon name={post.liked ? "heart-filled" : "heart"} size={16} />
            <span>{post.liked ? "Disukai" : "Suka"}</span>
            <span className="font-mono text-[11px] font-medium">{post.like_count}</span>
          </button>
        </form>

        <Link href={`/posts/${post.post_id}`} className="chip" aria-label={`${post.comment_count} komentar, buka detail postingan`}>
          <Icon name="comment" size={16} />
          <span>Komentar</span>
          <span className="font-mono text-[11px] font-medium">{post.comment_count}</span>
        </Link>
      </footer>
    </article>
  );
}
