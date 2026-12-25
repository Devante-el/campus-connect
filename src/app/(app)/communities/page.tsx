import type { Metadata } from "next";
import Link from "next/link";
import { communityIcon, communityToneClass } from "@/components/community-look";
import { EmptyState } from "@/components/empty-state";
import { Icon } from "@/components/icons";
import { JoinLeaveButton } from "@/components/join-leave-button";
import { PageGrid, PageHeader } from "@/components/page-grid";
import { CommunityRows, RailTitle } from "@/components/rail";
import { getCommunities, getCommunityCounts } from "@/lib/queries/communities";
import { requireViewer } from "@/lib/session";

export const metadata: Metadata = { title: "Komunitas" };

function filterHref(filter: "all" | "joined", q: string): string {
  const params = new URLSearchParams();
  if (filter === "joined") params.set("filter", "joined");
  if (q) params.set("q", q);
  const s = params.toString();
  return s ? `/communities?${s}` : "/communities";
}

export default async function CommunitiesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; filter?: string }>;
}) {
  const viewer = await requireViewer();
  const sp = await searchParams;
  const q = (sp.q ?? "").trim();
  const onlyJoined = sp.filter === "joined";

  const [communities, counts, joined] = await Promise.all([
    getCommunities(viewer.student_id, { q: q || undefined, onlyJoined }),
    getCommunityCounts(viewer.student_id),
    getCommunities(viewer.student_id, { onlyJoined: true }),
  ]);

  const emptyTitle = onlyJoined && !q ? "Belum bergabung ke komunitas" : "Tidak ada komunitas yang cocok";
  const emptyBody =
    onlyJoined && !q
      ? "Buka tab Semua, pilih komunitas, lalu tekan Gabung."
      : "Coba kata kunci lain atau kembali ke semua komunitas.";

  return (
    <PageGrid
      main={
        <>
          <PageHeader
            title="Daftar Komunitas"
            right={<span className="font-mono text-[11px] text-ink-muted">@{viewer.username}</span>}
          />

          <section className="card overflow-hidden" aria-label="Cari dan filter komunitas">
            <span className="stripe" aria-hidden="true" />
            <div className="flex flex-col gap-4 p-4 sm:p-5">
              <form method="GET" action="/communities" role="search" className="flex items-center gap-2">
                {onlyJoined ? <input type="hidden" name="filter" value="joined" /> : null}
                <label htmlFor="community-search" className="sr-only">
                  Cari komunitas berdasarkan nama atau deskripsi
                </label>
                <div className="relative min-w-0 flex-1">
                  <Icon
                    name="search"
                    size={18}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted"
                  />
                  <input
                    id="community-search"
                    name="q"
                    type="search"
                    defaultValue={q}
                    placeholder="Cari komunitas kampus…"
                    className="field field-pill pl-10"
                  />
                </div>
                <button type="submit" className="btn btn-primary w-11 shrink-0 px-0" aria-label="Cari">
                  <Icon name="search" size={18} />
                </button>
              </form>

              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href={filterHref("all", q)}
                  aria-current={!onlyJoined ? "page" : undefined}
                  className={`inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-[12.5px] font-semibold transition-colors ${
                    !onlyJoined
                      ? "pill-active shadow-[var(--panel-shadow)]"
                      : "bg-[var(--surface-3)] text-ink-muted hover:bg-[var(--surface-hover)] hover:text-ink"
                  }`}
                >
                  Semua <span className="text-[11.5px] font-semibold tabular-nums">{counts.total}</span>
                </Link>
                <Link
                  href={filterHref("joined", q)}
                  aria-current={onlyJoined ? "page" : undefined}
                  className={`inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-[12.5px] font-semibold transition-colors ${
                    onlyJoined
                      ? "pill-active shadow-[var(--panel-shadow)]"
                      : "bg-[var(--surface-3)] text-ink-muted hover:bg-[var(--surface-hover)] hover:text-ink"
                  }`}
                >
                  Diikuti <span className="text-[11.5px] font-semibold tabular-nums">{counts.joined}</span>
                </Link>
                {q ? (
                  <Link
                    href={filterHref(onlyJoined ? "joined" : "all", "")}
                    className="inline-flex min-h-11 items-center px-1 text-[12px] font-semibold text-primary-text hover:underline hover:underline-offset-2"
                  >
                    Hapus pencarian
                  </Link>
                ) : null}
              </div>
            </div>
          </section>

          {communities.length === 0 ? (
            <EmptyState icon="group" title={emptyTitle} body={emptyBody}>
              <Link href="/communities" className="btn btn-secondary">
                Lihat semua komunitas
              </Link>
            </EmptyState>
          ) : (
            <div className="flex flex-col gap-4">
              {communities.map((c) => (
                <article key={c.community_id} className="card flex flex-col gap-4 p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={`grid size-11 shrink-0 place-items-center rounded-full ${communityToneClass(c.community_id)}`}
                        aria-hidden="true"
                      >
                        <Icon name={communityIcon(c.community_id)} size={21} />
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="font-display text-[18px] font-semibold leading-tight text-ink">
                            <Link
                              href={`/communities/${c.community_id}`}
                              className="inline-flex min-h-6 items-center hover:underline hover:underline-offset-2"
                            >
                              {c.name}
                            </Link>
                          </h2>
                          {c.joined ? <span className="badge badge-soft">Diikuti</span> : null}
                        </div>
                        <p className="mt-1 text-[11.5px] text-ink-muted">
                          {c.member_count} anggota
                          {c.admin_username ? ` • Admin @${c.admin_username}` : ""}
                        </p>
                      </div>
                    </div>
                  </div>
                  <p className="text-[14px] leading-relaxed text-ink-muted">{c.description}</p>
                  <div className="flex items-center justify-between gap-2 border-t border-line pt-4">
                    <Link
                      href={`/communities/${c.community_id}`}
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[var(--surface-3)] px-4 text-[12.5px] font-semibold text-ink transition-colors hover:bg-[var(--surface-hover)]"
                    >
                      Buka komunitas
                      <Icon name="arrow-right" size={16} />
                    </Link>
                    <JoinLeaveButton communityId={c.community_id} joined={c.joined} compact />
                  </div>
                </article>
              ))}
            </div>
          )}
        </>
      }
      aside={
        <section className="rail-card p-5" aria-label="Komunitas yang diikuti">
          <RailTitle title="Komunitas diikuti" link={{ href: "/communities", label: "Jelajahi" }} />
          {joined.length === 0 ? (
            <p className="mt-3 text-[13px] leading-relaxed text-ink-muted">Belum bergabung ke komunitas.</p>
          ) : (
            <CommunityRows communities={joined} />
          )}
        </section>
      }
    />
  );
}
