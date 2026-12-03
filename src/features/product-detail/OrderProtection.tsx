// coding-standard: maintained
import { RotateCcw, ShieldCheck } from "lucide-react";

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

/** What the marketplace plans to offer for every order. */
export default function OrderProtection() {
  return (
    <>
      <h2 className="text-base font-semibold text-foreground">Order protection</h2>
      <ul className="mt-2 flex flex-col gap-3">
        {points.map(({ Icon, title, text }) => (
          <li key={title} className="flex gap-2">
            <Icon aria-hidden="true" className="size-5 shrink-0 text-primary" />
            <div>
              <p className="font-medium text-foreground">{title}</p>
              <p className="text-xs text-muted-foreground">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
