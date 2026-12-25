"use client";

import { useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import { createPostAction } from "@/lib/actions";
import type { Student } from "@/lib/types";
import { Avatar } from "./avatar";
import { Icon } from "./icons";

type CommunityOption = { community_id: number; name: string };

/* Form buat post. Dipakai di feed (dropdown komunitas), detail komunitas (komunitas terkunci), dan di dalam sheet feed (embedded). */
export function PostComposer({
  viewer,
  communities,
  lockedCommunity,
  embedded = false,
}: {
  viewer: Student;
  communities?: CommunityOption[];
  lockedCommunity?: CommunityOption;
  embedded?: boolean;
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
    <form ref={formRef} action={submit} className={embedded ? "flex flex-col gap-3 px-5 py-5 sm:px-6" : "card flex flex-col gap-3 p-5 sm:p-6"}>
      {lockedCommunity ? (
        <input type="hidden" name="community_id" value={lockedCommunity.community_id} />
      ) : null}

      {error ? (
        <p role="alert" className="text-[13px] font-medium text-danger">
          {error}
        </p>
      ) : null}

      <div className="flex items-start gap-3">
        <div className="relative hidden shrink-0 self-stretch sm:block">
          <Avatar student={viewer} />
          <span className="absolute bottom-0 left-1/2 top-11 w-1 -translate-x-1/2 rounded-full bg-line" aria-hidden="true" />
        </div>

        <div className="min-w-0 flex-1">
          <div className="mb-1.5 flex items-center justify-between gap-3">
            <span className="truncate text-[13px] font-semibold text-ink">{viewer.full_name}</span>
            <span className={`shrink-0 font-mono text-[11px] tabular-nums ${tooLong ? "font-semibold text-danger" : "text-ink-muted"}`}>
              {content.length}/2000
            </span>
          </div>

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
              lockedCommunity ? `Tulis sesuatu di ${lockedCommunity.name}…` : "Mulai thread baru…"
            }
            className="field min-h-[92px] resize-none rounded-[14px]"
          />
        </div>
      </div>

      <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
        {lockedCommunity ? (
          <span className="badge badge-soft gap-1.5">
            <Icon name="lock" size={13} />
            Komunitas: {lockedCommunity.name}
          </span>
        ) : (
          <select
            name="community_id"
            defaultValue=""
            aria-label="Komunitas tujuan postingan"
            className="field field-pill h-11 w-auto max-w-[210px] py-0 pr-8 text-[12.5px] font-semibold"
          >
            <option value="">Tanpa komunitas</option>
            {(communities ?? []).map((c) => (
              <option key={c.community_id} value={c.community_id}>
                {c.name}
              </option>
            ))}
          </select>
        )}

        <ComposerSubmit disabled={emptyContent || tooLong} />
      </div>
    </form>
  );
}

function ComposerSubmit({ disabled }: { disabled: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={disabled || pending} className="btn btn-grad ml-auto">
      {pending ? "Mengirim..." : "Posting"}
    </button>
  );
}
