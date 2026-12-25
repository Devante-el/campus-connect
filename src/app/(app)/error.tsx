"use client";

/* Error boundary untuk halaman di dalam (app): tampil kalau query/mutasi melempar error. */
export default function AppError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="mx-auto w-full max-w-[640px]">
      <div className="card p-6 text-center sm:p-7">
        <h1 className="font-display text-[26px] font-semibold leading-tight text-ink">Gagal memuat halaman</h1>
        <p className="mt-2 text-[13.5px] leading-relaxed text-ink-muted">
          Ada gangguan saat mengambil data. Coba muat ulang sebentar lagi.
        </p>
        <button type="button" onClick={reset} className="btn btn-primary mt-5">
          Coba lagi
        </button>
      </div>
    </div>
  );
}
