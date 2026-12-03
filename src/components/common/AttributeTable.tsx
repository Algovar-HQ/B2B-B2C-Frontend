// coding-standard: maintained
type AttributeTableProps = { title: string; items: { name: string; value: string }[] };

/** Titled table of names and values, two pairs per row from the `sm` breakpoint. */
export default function AttributeTable({ title, items }: AttributeTableProps) {
  return (
    <>
      <h3 className="text-base font-semibold text-foreground">{title}</h3>
      <dl className="mt-3 mb-6 grid gap-px overflow-hidden rounded-surface border border-border bg-border text-sm sm:grid-cols-2">
        {items.map(({ name, value }) => (
          <div key={name} className="grid grid-cols-[2fr_3fr] bg-surface sm:last:odd:col-span-2 sm:last:odd:grid-cols-[1fr_4fr]">
            <dt className="bg-surface-muted p-4 text-foreground">{name}</dt>
            <dd className="p-4 font-semibold text-foreground">{value}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
