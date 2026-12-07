// coding-standard: maintained
import { ChevronRight, RotateCcw, ShieldCheck } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Paragraph } from "@/components/ui";
import { cn } from "@/lib/utils";

const points = [
  {
    Icon: ShieldCheck,
    title: "Secure payment",
    text: "Payment will run on the page of a payment provider. Card details never reach this site.",
  },
  {
    Icon: RotateCcw,
    title: "Returns and refunds",
    text: "You will be able to ask for a return or refund when an order arrives damaged or wrong.",
  },
];

type OrderProtectionProps = {
  /** The larger look of the cart summary, with the whole texts. */
  large?: boolean;
  /** Logos after the title of the secure payment. */
  paymentLogos?: ReactNode;
};

/** What the marketplace plans to offer for every order; the title leads to the help center. */
export default function OrderProtection({ large = false, paymentLogos }: OrderProtectionProps) {
  return (
    <>
      <Link
        href="/help/buyer-help-center"
        className={cn(
          "flex items-center justify-between gap-2 text-base leading-6 font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-ring",
          large && "font-bold",
        )}
      >
        Order protection
        <ChevronRight aria-hidden="true" className={large ? "size-4" : "size-5"} />
      </Link>
      <ul className={cn("flex flex-col", large ? "mt-3.5 gap-3" : "mt-3 gap-3")}>
        {points.map(({ Icon, title, text }, index) => (
          <li key={title}>
            <Paragraph strong className={cn("flex items-center leading-5", large ? "gap-1 text-base whitespace-nowrap" : "gap-2")}>
              <Icon aria-hidden="true" className={cn("shrink-0 text-good", large ? "size-5" : "size-4")} />
              {title}
              {index === 0 && paymentLogos}
            </Paragraph>
            <Paragraph
              size={large ? "sm" : "xs"}
              tone={large ? undefined : "subtle"}
              className={large ? "mt-1 pl-6 leading-5" : "mt-1 line-clamp-2 pl-6 leading-4"}
            >
              {text}
            </Paragraph>
          </li>
        ))}
      </ul>
    </>
  );
}
