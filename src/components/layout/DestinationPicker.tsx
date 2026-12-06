// coding-standard: maintained
"use client";

import { useState, type ReactNode } from "react";
import { Form, Popover } from "@/components/common";
import { useSaveDestination } from "@/hooks/use-destination";
import { marketOptions } from "@/lib/marketOptions";
import { createDestinationSchema } from "@/schemas/destination.schema";
import type { Market } from "@/types/market";

type DestinationPickerProps = {
  markets: Market[];
  country?: string;
  /** Flag of the chosen country, drawn on the server. */
  flag?: ReactNode;
};

export default function DestinationPicker({ markets, country, flag }: DestinationPickerProps) {
  const [open, setOpen] = useState(false);

  return (
    <Popover
      open={open}
      onOpenChange={setOpen}
      title="Where should we deliver?"
      triggerClassName="font-normal text-foreground"
      triggerLabel={
        <span className="flex flex-col items-start">
          <span className="text-xs">Deliver to:</span>
          <span className="flex items-center gap-1 font-semibold leading-4.5">
            {flag}
            {country ?? "Choose country"}
          </span>
        </span>
      }
    >
      {/* The mobile menu closes when a form inside it is submitted. This one must stay open for errors. */}
      <div onSubmit={(event) => event.stopPropagation()}>
        <Form
          schema={createDestinationSchema(markets)}
          defaultValues={{ country: country ?? "" }}
          mutation={useSaveDestination()}
          onSuccess={() => setOpen(false)}
          submitLabel="Save country"
          sections={[
            {
              fields: [
                {
                  name: "country",
                  type: "select",
                  label: "Destination country",
                  description: "You confirm it again at checkout",
                  placeholder: "Choose a country",
                  options: marketOptions(markets),
                },
              ],
            },
          ]}
        />
      </div>
    </Popover>
  );
}
