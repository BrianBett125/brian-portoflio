export default function Loading() {
  return (
    <div className="mx-auto w-full max-w-6xl space-y-8 px-4 py-12 sm:px-6" role="status" aria-live="polite" aria-label="Loading page">
      <div className="h-5 w-32 animate-pulse rounded-lg bg-background-secondary" />
      <div className="h-14 max-w-3xl animate-pulse rounded-lg bg-background-secondary sm:h-20" />
      <div className="h-20 max-w-2xl animate-pulse rounded-lg bg-background-secondary" />
      <div className="grid gap-4 md:grid-cols-3">
        {[0, 1, 2].map((item) => <div key={item} className="h-48 animate-pulse rounded-2xl border border-foreground/10 bg-background-secondary" />)}
      </div>
      <span className="sr-only">Loading page…</span>
    </div>
  );
}
