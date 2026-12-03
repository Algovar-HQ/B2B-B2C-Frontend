// coding-standard: maintained
export default function ProductSkeleton() {
  return (
    <div
      role="status"
      className="grid gap-6 md:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_18rem]"
    >
      <span className="sr-only">Loading product</span>
      <div className="aspect-square rounded-surface bg-muted" />
      <div className="h-96 rounded-surface bg-muted" />
      <div className="hidden h-96 rounded-surface bg-muted lg:block" />
    </div>
  );
}
