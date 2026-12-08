// coding-standard: maintained
import Link from "next/link";
import { Button } from "@/components/ui";
import { getSignedInName } from "@/lib/session";
import { siteData } from "@/lib/site";

/** Create account in the header bar, for visitors only. Wrap in `<Suspense>`: it reads the session cookie. */
export default async function VisitorLinks() {
  if ((await getSignedInName()) !== undefined) return null;

  return siteData.accountLinks.map(({ label, href }) => (
    <Button key={label} asChild variant="cta" size="md" className="hidden lg:inline-flex">
      <Link href={href}>{label}</Link>
    </Button>
  ));
}
