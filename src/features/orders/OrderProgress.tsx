// coding-standard: maintained
import { Check } from "lucide-react";
import { Paragraph } from "@/components/ui";
import { formatDate } from "@/lib/formatDate";
import { orderStages } from "@/lib/orderStatus";
import { cn } from "@/lib/utils";
import type { Order } from "@/types/order";

/** The stages of the order with the day each one was reached. */
export default function OrderProgress({ dates }: Pick<Order, "dates">) {
  return (
    <ol className="grid gap-3 sm:grid-cols-5">
      {orderStages.map(({ stage, label }) => {
        const date = dates[stage];
        return (
          <li
            key={stage}
            className={cn(
              "flex gap-3 border-l-2 pl-3 sm:flex-col sm:gap-1 sm:border-t-2 sm:border-l-0 sm:pt-3 sm:pl-0",
              date ? "border-primary" : "border-border",
            )}
          >
            <Check
              aria-hidden="true"
              className={cn("size-4 shrink-0 text-primary", !date && "invisible")}
            />
            <div>
              <Paragraph strong={Boolean(date)} tone={date ? undefined : "muted"}>{label}</Paragraph>
              <Paragraph size="xs" tone="muted">{date ? formatDate(date) : "Not yet"}</Paragraph>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
