import type { ReactNode } from "react";

/* Grid halaman: kolom utama (maks 640px) + rel kanan 272px di layar xl; di bawah xl rel turun ke bawah. */
export function PageGrid({ main, aside }: { main: ReactNode; aside?: ReactNode }) {
  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_272px]">
      <div className="mx-auto w-full min-w-0 max-w-[640px] space-y-5 xl:mx-0">{main}</div>
      {aside ? (
        <aside
          aria-label="Informasi tambahan"
          className="mx-auto w-full min-w-0 max-w-[640px] space-y-5 xl:sticky xl:top-5 xl:mx-0 xl:max-w-none xl:self-start"
        >
          {aside}
        </aside>
      ) : null}
    </div>
  );
}

export function PageHeader({ title, right, back }: { title: string; right?: ReactNode; back?: ReactNode }) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-3">
      <div className="min-w-0">
        {back}
        <h1 className="font-display text-[26px] font-bold leading-tight tracking-tight text-ink">{title}</h1>
      </div>
      {right ? <div className="shrink-0 pb-0.5">{right}</div> : null}
    </header>
  );
}
