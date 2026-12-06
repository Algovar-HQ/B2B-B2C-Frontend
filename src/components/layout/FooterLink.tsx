// coding-standard: maintained
import Link from "next/link";
import type { ReactNode } from "react";
import { Text } from "@/components/ui";

type FooterLinkProps = {
  label: string;
  href?: string;
  /** Shown instead of the label, such as a logo that has the label as its name. */
  children?: ReactNode;
};

/** A footer entry. One without `href` has no page yet and is plain text. */
export default function FooterLink({ label, href, children }: FooterLinkProps) {
  if (!href) return <Text tone="muted">{children ?? label}</Text>;

  return (
    <Link href={href} className="hover:underline focus-visible:outline-2 focus-visible:outline-ring">
      {children ?? label}
    </Link>
  );
}
