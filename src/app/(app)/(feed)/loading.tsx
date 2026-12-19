/* Skeleton khusus feed: hanya route "/" yang dibungkus Suspense ini (404 di route lain tetap 404 asli). */
export default function FeedLoading() {
  return (
    <div className="mx-auto w-full max-w-[640px] space-y-5" aria-hidden="true">
      <p className="sr-only" role="status">
        Memuat feed…
      </p>
      <div className="h-9 w-32 animate-pulse motion-reduce:animate-none rounded-lg bg-surface-2" />
      <div className="card h-40 animate-pulse motion-reduce:animate-none" />
      <div className="card h-32 animate-pulse motion-reduce:animate-none" />
      <div className="card h-32 animate-pulse motion-reduce:animate-none" />
    </div>
  );
}
