import type { Metadata } from "next";
import Link from "next/link";
import { Avatar } from "@/components/avatar";
import { AddFriendForm, RespondForms } from "@/components/friend-actions";
import { Icon } from "@/components/icons";
import { PageGrid, PageHeader } from "@/components/page-grid";
import { RailTitle, SuggestionRows } from "@/components/rail";
import { timeAgo } from "@/lib/format";
import { getIncomingRequests, getOutgoingRequests, getSuggestions, searchStudents } from "@/lib/queries/friends";
import { getStudentFriends } from "@/lib/queries/students";
import { requireViewer } from "@/lib/session";
import type { SearchStudent } from "@/lib/types";

export const metadata: Metadata = { title: "Teman" };

const TABS = [
  { key: "incoming", label: "Permintaan masuk", icon: "inbox" },
  { key: "outgoing", label: "Terkirim", icon: "send" },
  { key: "friends", label: "Teman", icon: "users" },
] as const;

type TabKey = (typeof TABS)[number]["key"];

function tabHref(tab: TabKey, q: string): string {
  const params = new URLSearchParams();
  params.set("tab", tab);
  if (q) params.set("q", q);
  return `/friends?${params.toString()}`;
}

/* Tombol aksi baris hasil pencarian, ditentukan status relasi dua arah. */
function SearchAction({ student }: { student: SearchStudent }) {
  if (student.out_status === "accepted" || student.in_status === "accepted") {
    return <span className="badge badge-soft">Sudah teman</span>;
  }
  if (student.out_status === "pending") {
    return <span className="badge badge-neutral">Menunggu</span>;
  }
  if (student.in_status === "pending") {
    return <RespondForms requesterId={student.student_id} compact />;
  }
  return <AddFriendForm targetId={student.student_id} compact />;
}

export default async function FriendsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; tab?: string }>;
}) {
  const viewer = await requireViewer();
  const sp = await searchParams;
  const q = (sp.q ?? "").trim();
  const tab: TabKey = sp.tab === "outgoing" || sp.tab === "friends" ? sp.tab : "incoming";

  const [incoming, outgoing, friends, suggestions, results] = await Promise.all([
    getIncomingRequests(viewer.student_id),
    getOutgoingRequests(viewer.student_id),
    getStudentFriends(viewer.student_id),
    getSuggestions(viewer.student_id, 4),
    q ? searchStudents(viewer.student_id, q) : Promise.resolve([]),
  ]);

  const counts: Record<TabKey, number> = {
    incoming: incoming.length,
    outgoing: outgoing.length,
    friends: friends.length,
  };

  return (
    <PageGrid
      main={
        <>
          <PageHeader
            title="Teman"
            right={<span className="font-mono text-[11px] text-ink-muted">@{viewer.username}</span>}
          />

          <section className="card overflow-hidden" aria-labelledby="cari-title">
            <span className="stripe" aria-hidden="true" />
            <div className="flex flex-col gap-3 p-4 sm:p-5">
              <h2 id="cari-title" className="text-[13.5px] font-semibold leading-tight text-ink">
                Cari mahasiswa
              </h2>
              <form method="GET" action="/friends" role="search" className="flex items-center gap-2">
                <input type="hidden" name="tab" value={tab} />
                <label htmlFor="friend-search" className="sr-only">
                  Cari mahasiswa berdasarkan nama atau username
                </label>
                <div className="relative min-w-0 flex-1">
                  <Icon
                    name="search"
                    size={18}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted"
                  />
                  <input
                    id="friend-search"
                    name="q"
                    type="search"
                    defaultValue={q}
                    placeholder="Nama atau username"
                    className="field field-pill pl-10"
                  />
                </div>
                <button type="submit" className="btn btn-primary w-11 shrink-0 px-0" aria-label="Cari">
                  <Icon name="search" size={18} />
                </button>
              </form>

              {q ? (
                <div className="border-t border-line pt-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-[13.5px] font-semibold text-ink">Hasil untuk &ldquo;{q}&rdquo;</p>
                    <Link
                      href={tabHref(tab, "")}
                      className="inline-flex min-h-11 items-center text-[12px] font-semibold text-primary-text hover:underline hover:underline-offset-2"
                    >
                      Hapus pencarian
                    </Link>
                  </div>
                  {results.length === 0 ? (
                    <p className="mt-2 text-[13px] text-ink-muted">Tidak ada mahasiswa yang cocok.</p>
                  ) : (
                    <ul className="mt-1 divide-y divide-line">
                      {results.map((s) => (
                        <li key={s.student_id} className="flex flex-wrap items-center gap-3 py-3">
                          <Avatar student={s} size="md" />
                          <div className="min-w-0 flex-1">
                            <Link
                              href={`/profile/${s.username}`}
                              className="block min-h-6 truncate text-[14px] font-semibold leading-6 text-ink hover:underline hover:underline-offset-2"
                            >
                              {s.full_name}
                            </Link>
                            <span className="block truncate font-mono text-[11px] text-ink-muted">@{s.username}</span>
                          </div>
                          <SearchAction student={s} />
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : null}
            </div>
          </section>

          <div className="flex flex-wrap items-center gap-2 px-1" role="navigation" aria-label="Jenis daftar">
            {TABS.map((t) => {
              const active = t.key === tab;
              return (
                <Link
                  key={t.key}
                  href={tabHref(t.key, q)}
                  aria-label={`${t.label} (${counts[t.key]})`}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-[12.5px] font-semibold transition-colors ${
                    active
                      ? "pill-active shadow-[var(--panel-shadow)]"
                      : "bg-[var(--surface-3)] text-ink-muted hover:bg-[var(--surface-hover)] hover:text-ink"
                  }`}
                >
                  <Icon name={t.icon} size={16} />
                  <span className="hidden sm:inline">{t.label}</span>
                  <span className="tabular-nums">{counts[t.key]}</span>
                </Link>
              );
            })}
          </div>

          <section className="card p-4 sm:p-5" aria-label="Daftar pertemanan">
            {tab === "incoming" ? (
              incoming.length === 0 ? (
                <p className="text-[13px] leading-relaxed text-ink-muted">Belum ada permintaan masuk.</p>
              ) : (
                <ul className="divide-y divide-line">
                  {incoming.map((r) => (
                    <li key={r.student_id} className="flex flex-wrap items-center gap-3 py-3">
                      <Avatar student={r} size="md" />
                      <div className="min-w-0 flex-1">
                        <Link
                          href={`/profile/${r.username}`}
                          className="block min-h-6 truncate text-[14px] font-semibold leading-6 text-ink hover:underline hover:underline-offset-2"
                        >
                          {r.full_name}
                        </Link>
                        <span className="block truncate font-mono text-[11px] text-ink-muted">@{r.username}</span>
                        <span className="block font-mono text-[11px] text-ink-muted">
                          {timeAgo(new Date(r.created_at))}
                        </span>
                      </div>
                      <RespondForms requesterId={r.student_id} compact />
                    </li>
                  ))}
                </ul>
              )
            ) : null}

            {tab === "outgoing" ? (
              outgoing.length === 0 ? (
                <p className="text-[13px] leading-relaxed text-ink-muted">Belum ada permintaan terkirim.</p>
              ) : (
                <ul className="divide-y divide-line">
                  {outgoing.map((r) => (
                    <li key={r.student_id} className="flex items-center gap-3 py-3">
                      <Avatar student={r} size="md" />
                      <div className="min-w-0 flex-1">
                        <Link
                          href={`/profile/${r.username}`}
                          className="block min-h-6 truncate text-[14px] font-semibold leading-6 text-ink hover:underline hover:underline-offset-2"
                        >
                          {r.full_name}
                        </Link>
                        <span className="block truncate font-mono text-[11px] text-ink-muted">@{r.username}</span>
                        <span className="block font-mono text-[11px] text-ink-muted">
                          {timeAgo(new Date(r.created_at))}
                        </span>
                      </div>
                      <span className="badge badge-neutral shrink-0">Menunggu</span>
                    </li>
                  ))}
                </ul>
              )
            ) : null}

            {tab === "friends" ? (
              friends.length === 0 ? (
                <p className="text-[13px] leading-relaxed text-ink-muted">
                  Belum ada teman. Cari mahasiswa di form pencarian untuk mulai.
                </p>
              ) : (
                <ul className="divide-y divide-line">
                  {friends.map((f) => (
                    <li key={f.student_id} className="flex items-center gap-3 py-3">
                      <Avatar student={f} size="md" />
                      <div className="min-w-0 flex-1">
                        <Link
                          href={`/profile/${f.username}`}
                          className="block min-h-6 truncate text-[14px] font-semibold leading-6 text-ink hover:underline hover:underline-offset-2"
                        >
                          {f.full_name}
                        </Link>
                        <span className="block truncate font-mono text-[11px] text-ink-muted">@{f.username}</span>
                      </div>
                      <Link href={`/profile/${f.username}`} className="btn btn-secondary btn-sm shrink-0">
                        Lihat profil
                      </Link>
                    </li>
                  ))}
                </ul>
              )
            ) : null}
          </section>
        </>
      }
      aside={
        <section className="rail-card p-5" aria-label="Kenali mahasiswa">
          <RailTitle title="Kenali mahasiswa" />
          {suggestions.length === 0 ? (
            <p className="mt-3 text-[13px] leading-relaxed text-ink-muted">
              Tidak ada saran pertemanan untuk saat ini.
            </p>
          ) : (
            <SuggestionRows people={suggestions} />
          )}
        </section>
      }
    />
  );
}
