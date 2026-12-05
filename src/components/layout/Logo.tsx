// coding-standard: maintained
import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="inline-flex shrink-0 items-center">
      <Image
        src="/tradehub_orange_cart_logo.png"
        alt="TradeHub home"
        width={2172}
        height={724}
        className="h-11 w-auto sm:h-12 lg:h-14"
      />
    </Link>
  );
}
