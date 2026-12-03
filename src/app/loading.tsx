// coding-standard: maintained
export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading content"
      className="mx-auto w-full max-w-page space-y-4 px-4 py-8 sm:px-6"
    >
      <div className="h-8 w-56 animate-pulse rounded-control bg-muted" />
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="h-36 animate-pulse rounded-surface bg-muted" />
        <div className="h-36 animate-pulse rounded-surface bg-muted" />
        <div className="h-36 animate-pulse rounded-surface bg-muted" />
      </div>
    </div>
  );
}
