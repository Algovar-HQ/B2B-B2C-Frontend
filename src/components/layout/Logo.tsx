// coding-standard: maintained
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

/** Site name link. `compact` keeps it 40px tall at every width, as in the bar of the customer area. */
export default function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="inline-flex shrink-0 items-center">
      <Image
        src="/tradehub_orange_cart_logo.png"
        alt="TradeHub home"
        width={2172}
        height={724}
        className={cn("h-10 w-auto", !compact && "sm:h-12 lg:h-14")}
      />
    </Link>
  );
}
