// coding-standard: maintained
import { ChevronRight, RotateCcw, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { Paragraph } from "@/components/ui";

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

/** What the marketplace plans to offer for every order; the title leads to the help center. */
export default function OrderProtection() {
  return (
    <>
      <Link
        href="/help/buyer-help-center"
        className="flex items-center justify-between gap-2 text-base leading-6 font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-ring"
      >
        Order protection
        <ChevronRight aria-hidden="true" className="size-5" />
      </Link>
      <ul className="mt-3 flex flex-col gap-3">
        {points.map(({ Icon, title, text }) => (
          <li key={title}>
            <Paragraph strong className="flex items-center gap-2 leading-5">
              <Icon aria-hidden="true" className="size-4 shrink-0 text-good" />
              {title}
            </Paragraph>
            <Paragraph size="xs" tone="subtle" className="mt-1 line-clamp-2 pl-6 leading-4">{text}</Paragraph>
          </li>
        ))}
      </ul>
    </>
  );
}
