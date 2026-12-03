// coding-standard: maintained
export default function SearchSkeleton() {
  return (
    <div
      role="status"
      className="grid grid-cols-[repeat(auto-fill,minmax(min(var(--layout-product-min),100%),1fr))] gap-3"
    >
      <span className="sr-only">Loading results</span>
      {Array.from({ length: 10 }, (_, index) => (
        <div key={index} className="h-96 rounded-surface bg-muted" />
      ))}
    </div>
  );
}
