import Link from "next/link";
import { timeAgo } from "@/lib/format";
import type { CommunitySummary, FriendRequestRow, PersonLite } from "@/lib/types";
import { AddFriendForm, RespondForms } from "./friend-actions";
import { Avatar } from "./avatar";
import { communityIcon, communityTone } from "./community-look";
import { Icon } from "./icons";

export function RailTitle({ title, link }: { title: string; link?: { href: string; label: string } }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <h2 className="font-display text-[15px] font-bold text-ink">{title}</h2>
      {link ? (
        <Link href={link.href} className="inline-flex min-h-11 items-center text-xs font-semibold text-primary-text underline-offset-2 hover:underline">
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
    <ul className="mt-2 space-y-0.5">
      {communities.map((c) => (
        <li key={c.community_id}>
          <Link
            href={`/communities/${c.community_id}`}
            className="flex min-h-11 items-center gap-2.5 rounded-xl px-1.5 py-1 transition-colors hover:bg-surface-2"
          >
            <span className={`icon-tile size-8 rounded-lg tone-${communityTone(c.community_id)}`} aria-hidden="true">
              <Icon name={communityIcon(c.community_id)} size={16} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium text-ink">{c.name}</span>
              {showMemberCount ? (
                <span className="block text-xs text-ink-muted">{c.member_count} anggota</span>
              ) : null}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function IncomingRequestRows({ requests }: { requests: FriendRequestRow[] }) {
  return (
    <ul className="mt-3 space-y-4">
      {requests.map((r) => (
        <li key={r.student_id}>
          <div className="flex items-start gap-2.5">
            <Avatar student={r} size="sm" />
            <div className="min-w-0 flex-1">
              <Link
                href={`/profile/${r.username}`}
                className="block truncate text-sm font-semibold text-ink hover:underline hover:underline-offset-2"
              >
                {r.full_name}
              </Link>
              <p className="font-mono text-[11px] text-ink-muted">@{r.username}</p>
              <p className="mt-0.5 text-xs text-ink-muted">{timeAgo(new Date(r.created_at))}</p>
            </div>
          </div>
          <div className="mt-2 pl-[42px]">
            <RespondForms requesterId={r.student_id} compact />
          </div>
        </li>
      ))}
    </ul>
  );
}

export function SuggestionRows({ people }: { people: PersonLite[] }) {
  return (
    <ul className="mt-2 space-y-2.5">
      {people.map((p) => (
        <li key={p.student_id} className="flex items-center gap-2.5">
          <Avatar student={p} size="sm" />
          <div className="min-w-0 flex-1">
            <Link
              href={`/profile/${p.username}`}
              className="block truncate text-sm font-semibold text-ink hover:underline hover:underline-offset-2"
            >
              {p.full_name}
            </Link>
            <p className="truncate font-mono text-[11px] text-ink-muted">@{p.username}</p>
          </div>
          <AddFriendForm targetId={p.student_id} compact />
        </li>
      ))}
    </ul>
  );
}
