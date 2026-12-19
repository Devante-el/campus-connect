"use client";

import { deletePostAction } from "@/lib/actions";
import { Icon } from "./icons";

/* Tombol hapus post (hanya dirender untuk post milik viewer). Konfirmasi dulu sebelum submit. */
export function DeletePostButton({ postId }: { postId: number }) {
  return (
    <form
      action={deletePostAction}
      onSubmit={(event) => {
        const ok = window.confirm("Hapus postingan ini? Komentar dan like-nya ikut terhapus.");
        if (!ok) event.preventDefault();
      }}
    >
      <input type="hidden" name="post_id" value={postId} />
      <button type="submit" aria-label="Hapus postingan" title="Hapus postingan" className="icon-btn hover:text-danger">
        <Icon name="trash" size={18} />
      </button>
    </form>
  );
}
