import type { ReactNode } from "react";

/* Grid halaman: kolom utama 12 kolom + rel kanan di layar xl; di bawah xl rel turun ke bawah. */
export function PageGrid({ main, aside }: { main: ReactNode; aside?: ReactNode }) {
  return (
    <div className="grid w-full max-w-[980px] grid-cols-12 items-start gap-8">
      <div className="col-span-12 flex min-w-0 flex-col gap-5 xl:col-span-8">{main}</div>
      {aside ? (
        <aside className="hidden min-w-0 flex-col gap-5 xl:col-span-4 xl:flex">{aside}</aside>
      ) : null}
    </div>
  );
}

/* Judul halaman: sans semibold + titik aksen gradien. */
export function PageHeader({
  title,
  right,
  back,
}: {
  title: string;
  right?: ReactNode;
  back?: ReactNode;
}) {
  return (
    <header className="flex items-center justify-between gap-3 px-1">
      <div className="min-w-0">
        {back}
        <div className="flex min-w-0 items-center gap-2">
          <h1 className="font-display text-[22px] font-semibold leading-tight tracking-[-0.01em] text-ink">
            {title}
          </h1>
          <span className="dot-accent" aria-hidden="true" />
        </div>
      </div>
      {right ? <div className="shrink-0">{right}</div> : null}
    </header>
  );
}
