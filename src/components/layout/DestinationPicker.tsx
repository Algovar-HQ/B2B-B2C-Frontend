// coding-standard: maintained
"use client";

import { MapPin } from "lucide-react";
import { useState } from "react";
import { Form, Popover } from "@/components/common";
import { useSaveDestination } from "@/hooks/use-destination";
import { marketOptions } from "@/lib/marketOptions";
import { createDestinationSchema } from "@/schemas/destination.schema";
import type { Market } from "@/types/market";

type DestinationPickerProps = { markets: Market[]; country?: string };

export default function DestinationPicker({ markets, country }: DestinationPickerProps) {
  const [open, setOpen] = useState(false);

  return (
    <Popover
      open={open}
      onOpenChange={setOpen}
      title="Where should we deliver?"
      triggerClassName="font-normal text-foreground lg:text-xs"
      triggerLabel={
        <>
          <MapPin aria-hidden="true" className="size-4" />
          {country ? `Deliver to: ${country}` : "Choose delivery country"}
        </>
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
