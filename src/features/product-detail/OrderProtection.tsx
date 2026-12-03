// coding-standard: maintained
import { RotateCcw, ShieldCheck } from "lucide-react";
import { Paragraph, Title } from "@/components/ui";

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
      <Title level={4} as="h2">Order protection</Title>
      <ul className="mt-2 flex flex-col gap-3">
        {points.map(({ Icon, title, text }) => (
          <li key={title} className="flex gap-2">
            <Icon aria-hidden="true" className="size-5 shrink-0 text-primary" />
            <div>
              <Paragraph strong>{title}</Paragraph>
              <Paragraph size="xs" tone="muted">{text}</Paragraph>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
