// coding-standard: maintained
"use client";

import { MapPin } from "lucide-react";
import { useState } from "react";
import { Form, Popover } from "@/components/common";
import { saveDestination } from "@/lib/actions/destination";
import { marketOptions } from "@/lib/marketOptions";
import { createDestinationSchema, type DestinationDetails } from "@/lib/schemas/destination";
import type { Market } from "@/types/market";

type DestinationPickerProps = { markets: Market[]; country?: string };

export default function DestinationPicker({ markets, country }: DestinationPickerProps) {
  const [open, setOpen] = useState(false);

  async function save(details: DestinationDetails) {
    const result = await saveDestination(details);
    if (!result.fieldErrors && !result.error) setOpen(false);
    return result;
  }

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
          action={save}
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
