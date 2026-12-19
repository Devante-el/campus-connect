"use client";

import { useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import { addCommentAction } from "@/lib/actions";

/* Form komentar di detail post: counter 1000 karakter, tombol nonaktif kalau kosong/kelebihan. */
export function CommentForm({ postId }: { postId: number }) {
  const [content, setContent] = useState("");
  const [error, setError] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const tooLong = content.length > 1000;

  async function submit(formData: FormData) {
    const result = await addCommentAction(formData);
    if (result.error) {
      setError(result.error);
      return;
    }
    setError(null);
    setContent("");
    formRef.current?.reset();
  }

  return (
    <form ref={formRef} action={submit}>
      <input type="hidden" name="post_id" value={postId} />
      <label htmlFor="comment-content" className="sr-only">
        Tulis komentar
      </label>
      <textarea
        id="comment-content"
        name="content"
        rows={2}
        value={content}
        onChange={(event) => setContent(event.target.value)}
        placeholder="Tulis komentar..."
        className="field min-h-[64px] resize-none"
      />
      {error ? (
        <p role="alert" className="mt-2 text-sm font-medium text-danger">
          {error}
        </p>
      ) : null}
      <div className="mt-2 flex items-center justify-between gap-3">
        <span className={`font-mono text-xs ${tooLong ? "font-semibold text-danger" : "text-ink-muted"}`}>
          {content.length}/1000
        </span>
        <CommentSubmit disabled={content.trim().length === 0 || tooLong} />
      </div>
    </form>
  );
}

function CommentSubmit({ disabled }: { disabled: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={disabled || pending} className="btn btn-primary btn-sm">
      {pending ? "Mengirim..." : "Kirim komentar"}
    </button>
  );
}
