// coding-standard: maintained
import Link from "next/link";
import { Text } from "@/components/ui";

type HeaderLinksProps = {
  label: string;
  /** An entry without `href` has no page yet and is plain text. */
  items: readonly { label: string; href?: string }[];
};

/** Header links one below the other with large touch targets, for the mobile menu. */
export default function HeaderLinks({ label, items }: HeaderLinksProps) {
  const itemClassName = "flex min-h-11 items-center text-sm";

  return (
    <nav aria-label={label} className="flex flex-col">
      {items.map((item) =>
        item.href ? (
          <Link
            key={item.label}
            href={item.href}
            className={`${itemClassName} hover:underline focus-visible:outline-2 focus-visible:outline-ring`}
          >
            {item.label}
          </Link>
        ) : (
          <Text key={item.label} className={itemClassName}>
            {item.label}
          </Text>
        ),
      )}
    </nav>
  );
}
