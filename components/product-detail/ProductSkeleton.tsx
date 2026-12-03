// coding-standard: maintained
export default function ProductSkeleton() {
  return (
    <div role="status" className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <span className="sr-only">Loading product</span>
      <div className="aspect-square rounded-surface bg-muted" />
      <div className="h-96 rounded-surface bg-muted" />
      <div className="h-96 rounded-surface bg-muted" />
    </div>
  );
}
