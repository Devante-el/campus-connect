import Link from "next/link";
import { respondFriendAction } from "@/lib/actions";
import type { CommunitySummary, FriendRequestRow, PersonLite } from "@/lib/types";
import { AddFriendForm } from "./friend-actions";
import { Avatar } from "./avatar";
import { Icon } from "./icons";

export function RailTitle({ title, link }: { title: string; link?: { href: string; label: string } }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <h2 className="font-display text-[15px] font-semibold leading-tight text-ink">{title}</h2>
      {link ? (
        <Link
          href={link.href}
          className="inline-flex min-h-11 items-center font-body text-[12px] font-semibold text-primary-text hover:underline"
        >
          {link.label}
        </Link>
      ) : null}
    </div>
  );
}

export function CommunityRows({
  communities,
  showMemberCount = true,
}: {
  communities: Pick<CommunitySummary, "community_id" | "name" | "member_count">[];
  showMemberCount?: boolean;
}) {
  return (
    <ul className="flex flex-col">
      {communities.map((c) => (
        <li key={c.community_id}>
          <Link
            href={`/communities/${c.community_id}`}
            className="flex min-h-11 items-center gap-3 rounded-[12px] px-2 py-2 transition-colors hover:bg-surface-3"
          >
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13.5px] font-semibold leading-tight text-ink">{c.name}</span>
              {showMemberCount ? (
                <span className="block text-[11.5px] text-ink-muted">{c.member_count} anggota</span>
              ) : null}
            </span>
            <Icon name="chevron-right" size={16} className="shrink-0 text-ink-muted" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function IncomingRequestRows({ requests }: { requests: FriendRequestRow[] }) {
  return (
    <ul className="mt-3 flex flex-col gap-3">
      {requests.map((r) => (
        <li key={r.student_id} className="flex items-center gap-3">
          <Avatar student={r} size="md" />
          <div className="min-w-0 flex-1">
            <Link
              href={`/profile/${r.username}`}
              className="block min-h-6 truncate text-[13.5px] font-semibold leading-tight text-ink hover:underline hover:underline-offset-2"
            >
              {r.full_name}
            </Link>
            <p className="truncate font-mono text-[11px] text-ink-muted">@{r.username}</p>
          </div>
          <div className="shrink-0">
            <form action={respondFriendAction}>
              <input type="hidden" name="requester_id" value={r.student_id} />
              <input type="hidden" name="decision" value="accepted" />
              <button type="submit" className="btn btn-primary btn-sm">
                Terima
              </button>
            </form>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function SuggestionRows({ people }: { people: PersonLite[] }) {
  return (
    <ul className="mt-3 flex flex-col">
      {people.map((p) => (
        <li key={p.student_id} className="flex items-center gap-3 py-2">
          <Avatar student={p} size="md" />
          <div className="min-w-0 flex-1">
            <Link
              href={`/profile/${p.username}`}
              className="block min-h-6 truncate text-[13.5px] font-semibold leading-tight text-ink hover:underline hover:underline-offset-2"
            >
              {p.full_name}
            </Link>
            <p className="truncate font-mono text-[11px] text-ink-muted">@{p.username}</p>
          </div>
          <div className="shrink-0">
            <AddFriendForm targetId={p.student_id} compact label="Tambah" />
          </div>
        </li>
      ))}
    </ul>
  );
}
