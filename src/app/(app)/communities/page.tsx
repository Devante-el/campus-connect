import type { Metadata } from "next";
import Link from "next/link";
import { communityIcon, communityTone } from "@/components/community-look";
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
            title="Komunitas"
            right={<span className="font-mono text-xs text-ink-muted">@{viewer.username}</span>}
          />

          <section className="card p-4 sm:p-5" aria-label="Cari dan filter komunitas">
            <form method="GET" action="/communities" role="search" className="flex flex-wrap items-center gap-2">
              {onlyJoined ? <input type="hidden" name="filter" value="joined" /> : null}
              <label htmlFor="community-search" className="sr-only">
                Cari komunitas berdasarkan nama atau deskripsi
              </label>
              <input
                id="community-search"
                name="q"
                type="search"
                defaultValue={q}
                placeholder="Cari nama atau deskripsi komunitas"
                className="field min-w-0 flex-1 sm:min-w-[260px]"
              />
              <button type="submit" className="btn btn-primary">
                <Icon name="search" size={16} />
                Cari
              </button>
            </form>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <Link
                href={filterHref("all", q)}
                aria-current={!onlyJoined ? "page" : undefined}
                className={`chip ${!onlyJoined ? "chip-on" : ""}`}
              >
                Semua <span className="font-mono text-[11px]">{counts.total}</span>
              </Link>
              <Link
                href={filterHref("joined", q)}
                aria-current={onlyJoined ? "page" : undefined}
                className={`chip ${onlyJoined ? "chip-on" : ""}`}
              >
                Diikuti <span className="font-mono text-[11px]">{counts.joined}</span>
              </Link>
              {q ? (
                <Link
                  href={filterHref(onlyJoined ? "joined" : "all", "")}
                  className="inline-flex min-h-11 items-center px-1 text-xs font-semibold text-primary-text underline-offset-2 hover:underline"
                >
                  Hapus pencarian
                </Link>
              ) : null}
            </div>
          </section>

          {communities.length === 0 ? (
            <EmptyState icon="group" title={emptyTitle} body={emptyBody}>
              {q || onlyJoined ? (
                <Link href="/communities" className="btn btn-secondary">
                  Lihat semua komunitas
                </Link>
              ) : null}
            </EmptyState>
          ) : (
            <div className="space-y-4">
              {communities.map((c) => (
                <article key={c.community_id} className="card p-4 sm:p-5">
                  <div className="flex items-start gap-3">
                    <span className={`icon-tile tone-${communityTone(c.community_id)}`} aria-hidden="true">
                      <Icon name={communityIcon(c.community_id)} size={20} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h2 className="font-display text-[17px] font-bold leading-snug text-ink">
                        <Link href={`/communities/${c.community_id}`} className="hover:underline hover:underline-offset-2">
                          {c.name}
                        </Link>
                      </h2>
                      <p className="mt-0.5 flex flex-wrap gap-x-2 text-xs text-ink-muted">
                        <span>{c.member_count} anggota</span>
                        {c.admin_username ? (
                          <span>
                            Admin: <span className="font-mono">@{c.admin_username}</span>
                          </span>
                        ) : null}
                      </p>
                    </div>
                    {c.joined ? <span className="badge badge-soft">Diikuti</span> : null}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">{c.description}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <Link href={`/communities/${c.community_id}`} className="btn btn-secondary btn-sm">
                      Buka komunitas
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
        <section className="card p-4" aria-label="Komunitas yang diikuti">
          <RailTitle title="Komunitas diikuti" link={{ href: "/communities", label: "Jelajahi" }} />
          {joined.length === 0 ? (
            <p className="mt-3 text-sm text-ink-muted">Belum bergabung ke komunitas.</p>
          ) : (
            <CommunityRows communities={joined} />
          )}
        </section>
      }
    />
  );
}
