// coding-standard: maintained
"use client";

import Link from "next/link";
import { Button } from "@/components/ui";
import { useProfile } from "@/hooks/queries/use-account";
import { siteData } from "@/lib/site";

/** Create account and the like, for visitors only: hidden until it is known that nobody is signed in. */
export default function VisitorLinks() {
  const { data: profile, isPending } = useProfile();
  if (isPending || profile) return null;

  return siteData.accountLinks.map(({ label, href }) => (
    <Button key={label} asChild variant="cta" size="md" className="hidden lg:inline-flex">
      <Link href={href}>{label}</Link>
    </Button>
  ));
}
