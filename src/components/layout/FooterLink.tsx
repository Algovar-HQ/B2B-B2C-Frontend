// coding-standard: maintained
import Link from "next/link";
import { Text } from "@/components/ui";

/** A footer entry. One without `href` has no page yet and is plain text. */
export default function FooterLink({ label, href }: { label: string; href?: string }) {
  if (!href) return <Text tone="muted">{label}</Text>;

  return (
    <Link href={href} className="hover:underline focus-visible:outline-2 focus-visible:outline-ring">
      {label}
    </Link>
  );
}
