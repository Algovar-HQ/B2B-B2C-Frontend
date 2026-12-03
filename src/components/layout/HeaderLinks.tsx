// coding-standard: maintained
import Link from "next/link";
import { Text } from "@/components/ui";
import { cn } from "@/lib/utils";

type HeaderLinksProps = {
  label: string;
  /** An entry without `href` has no page yet and is plain text. */
  items: readonly { label: string; href?: string }[];
  /** One below the other with large touch targets, for the mobile menu. */
  vertical?: boolean;
};

export default function HeaderLinks({ label, items, vertical = false }: HeaderLinksProps) {
  const itemClassName = cn(vertical && "flex min-h-11 items-center text-sm");

  return (
    <nav aria-label={label} className={cn("flex", vertical ? "flex-col" : "flex-wrap gap-5")}>
      {items.map((item) =>
        item.href ? (
          <Link
            key={item.label}
            href={item.href}
            className={cn(
              "hover:underline focus-visible:outline-2 focus-visible:outline-ring",
              itemClassName,
            )}
          >
            {item.label}
          </Link>
        ) : (
          <Text key={item.label} tone="muted" className={itemClassName}>
            {item.label}
          </Text>
        ),
      )}
    </nav>
  );
}
