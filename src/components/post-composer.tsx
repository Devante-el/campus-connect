"use client";

import { useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import { createPostAction } from "@/lib/actions";
import type { Student } from "@/lib/types";
import { Avatar } from "./avatar";
import { Icon } from "./icons";

type CommunityOption = { community_id: number; name: string };

/* Form buat post. Dipakai di feed (dropdown komunitas) dan detail komunitas (komunitas terkunci). */
export function PostComposer({
  viewer,
  communities,
  lockedCommunity,
}: {
  viewer: Student;
  communities?: CommunityOption[];
  lockedCommunity?: CommunityOption;
}) {
  const [content, setContent] = useState("");
  const [error, setError] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const tooLong = content.length > 2000;
  const emptyContent = content.trim().length === 0;

  async function submit(formData: FormData) {
    const result = await createPostAction(formData);
    if (result.error) {
      setError(result.error);
      return;
    }
    setError(null);
    setContent("");
    formRef.current?.reset();
  }

  return (
    <form ref={formRef} action={submit} className="card p-4 sm:p-5">
      {lockedCommunity ? (
        <input type="hidden" name="community_id" value={lockedCommunity.community_id} />
      ) : null}

      <div className="flex items-start gap-3">
        <Avatar student={viewer} />
        <div className="min-w-0 flex-1">
          <label htmlFor="post-content" className="sr-only">
            Tulis postingan
          </label>
          <textarea
            id="post-content"
            name="content"
            rows={3}
            value={content}
            onChange={(event) => setContent(event.target.value)}
            placeholder={
              lockedCommunity ? `Tulis postingan di ${lockedCommunity.name}...` : "Tulis sesuatu untuk kampus..."
            }
            className="field min-h-[88px] resize-none"
          />
        </div>
      </div>

      {error ? (
        <p role="alert" className="mt-2 text-sm font-medium text-danger">
          {error}
        </p>
      ) : null}

      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-line pt-3">
        {lockedCommunity ? (
          <span className="inline-flex items-center gap-1.5 text-[13px] text-ink-muted">
            <Icon name="lock" size={14} />
            Di {lockedCommunity.name}
          </span>
        ) : (
          <select
            name="community_id"
            defaultValue=""
            aria-label="Komunitas tujuan postingan"
            className="field h-11 w-auto min-w-0 max-w-[200px] flex-1 basis-[130px] text-[13px]"
          >
            <option value="">Tanpa komunitas</option>
            {(communities ?? []).map((c) => (
              <option key={c.community_id} value={c.community_id}>
                {c.name}
              </option>
            ))}
          </select>
        )}

        <span className={`font-mono text-[13px] ${tooLong ? "font-semibold text-danger" : "text-ink-muted"}`}>
          {content.length}/2000
        </span>

        <ComposerSubmit disabled={emptyContent || tooLong} />
      </div>
    </form>
  );
}

function ComposerSubmit({ disabled }: { disabled: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={disabled || pending} className="btn btn-primary btn-sm ml-auto min-h-11 px-5">
      {pending ? "Mengirim..." : "Posting"}
    </button>
  );
}
