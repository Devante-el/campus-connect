/* Skeleton khusus feed: hanya route "/" yang dibungkus Suspense ini (404 di route lain tetap 404 asli). */
export default function FeedLoading() {
  return (
    <div
      className="mx-auto grid w-full max-w-[980px] grid-cols-12 items-start gap-8"
      aria-hidden="true"
    >
      <p className="sr-only" role="status">
        Memuat feed…
      </p>
      <div className="col-span-12 flex flex-col gap-5 xl:col-span-8">
        <div className="h-8 w-40 animate-pulse rounded-full bg-surface-2 motion-reduce:animate-none" />
        <div className="sheet">
          <span className="stripe" />
          <div className="flex flex-col gap-4 p-5 sm:p-6">
            <div className="h-24 animate-pulse rounded-[16px] bg-[var(--surface-3)] motion-reduce:animate-none" />
            <div className="flex items-center justify-between gap-3">
              <div className="h-11 w-44 animate-pulse rounded-full bg-surface-2 motion-reduce:animate-none" />
              <div className="h-11 w-24 animate-pulse rounded-full bg-surface-2 motion-reduce:animate-none" />
            </div>
          </div>
          <div className="border-t border-line px-5 py-5 sm:px-6">
            <div className="flex items-start gap-3">
              <div className="size-10 shrink-0 animate-pulse rounded-full bg-surface-2 motion-reduce:animate-none" />
              <div className="flex flex-1 flex-col gap-2">
                <div className="h-4 w-32 animate-pulse rounded-full bg-surface-2 motion-reduce:animate-none" />
                <div className="h-4 w-full animate-pulse rounded-full bg-surface-2 motion-reduce:animate-none" />
                <div className="h-4 w-2/3 animate-pulse rounded-full bg-surface-2 motion-reduce:animate-none" />
              </div>
            </div>
          </div>
        </div>
        <div className="card h-40 animate-pulse motion-reduce:animate-none" />
        <div className="card h-40 animate-pulse motion-reduce:animate-none" />
      </div>
      <aside className="hidden flex-col gap-5 xl:col-span-4 xl:flex">
        <div className="rail-card h-48 animate-pulse motion-reduce:animate-none" />
        <div className="rail-card h-40 animate-pulse motion-reduce:animate-none" />
      </aside>
    </div>
  );
}
