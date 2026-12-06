// coding-standard: maintained
import { Text, Title } from "@/components/ui";

type AttributeTableProps = {
  /** Leave out when the section above already names the table. */
  title?: string;
  /** The tag of the title, `h2` when the table is directly below the page title. */
  titleTag?: "h2" | "h3";
  items: { name: string; value: string }[];
};

/** Titled table of names and values, two pairs per row from the `sm` breakpoint. */
export default function AttributeTable({ title, titleTag = "h3", items }: AttributeTableProps) {
  return (
    <>
      {title && <Title level={4} as={titleTag} className="mb-3">{title}</Title>}
      <dl className="mb-6 grid gap-px overflow-hidden border border-border bg-border text-sm leading-4.5 sm:grid-cols-2">
        {items.map(({ name, value }) => (
          <div key={name} className="grid grid-cols-[2fr_3fr] bg-surface sm:last:odd:col-span-2 sm:last:odd:grid-cols-[1fr_4fr]">
            <Text as="dt" className="bg-surface-muted p-4">{name}</Text>
            <Text as="dd" className="p-4 font-medium">{value}</Text>
          </div>
        ))}
      </dl>
    </>
  );
}
