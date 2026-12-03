// coding-standard: maintained
export default function SearchSkeleton() {
  return (
    <div role="status" className="flex items-start gap-6">
      <span className="sr-only">Loading products</span>
      <div className="hidden h-96 w-(--ds-layout-sidebar-width) shrink-0 rounded-surface bg-muted lg:block" />
      <div className="grid flex-1 grid-cols-[repeat(auto-fill,minmax(var(--ds-layout-product-min-width),1fr))] gap-3">
        {Array.from({ length: 8 }, (_, index) => (
          <div key={index} className="h-96 rounded-surface bg-muted" />
        ))}
      </div>
    </div>
  );
}
