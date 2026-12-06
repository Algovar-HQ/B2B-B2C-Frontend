// coding-standard: maintained
export default function ProductSkeleton() {
  return (
    <div
      role="status"
      className="grid gap-4 md:grid-cols-2 lg:grid-cols-[minmax(0,425fr)_minmax(0,460fr)_minmax(0,283fr)]"
    >
      <span className="sr-only">Loading product</span>
      <div className="aspect-square rounded-xl bg-muted" />
      <div className="h-96 rounded-xl bg-muted" />
      <div className="hidden h-96 rounded-xl bg-muted lg:block" />
    </div>
  );
}
