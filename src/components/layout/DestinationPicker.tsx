// coding-standard: maintained
"use client";

import Link from "next/link";
import { Form } from "@/components/common";
import { Button, Paragraph, Title } from "@/components/ui";
import { useSaveDestination } from "@/hooks/use-destination";
import { marketOptions } from "@/lib/marketOptions";
import { siteData } from "@/lib/site";
import { createDestinationSchema } from "@/schemas/destination.schema";
import type { Market } from "@/types/market";

type DestinationPickerProps = { markets: Market[]; country?: string };

/** Content of the delivery country panel: sign in for an address, or pick a country. */
export default function DestinationPicker({ markets, country }: DestinationPickerProps) {
  const { title, text, signIn } = siteData.menus.destination;

  return (
    // The mobile menu closes when a form inside it is submitted. This one must stay open for errors.
    <div className="flex flex-col" onSubmit={(event) => event.stopPropagation()}>
      <Title level={4} as="p" className="leading-6 font-bold">{title}</Title>
      <Paragraph className="mt-2 leading-5.5">{text}</Paragraph>
      <Button asChild variant="cta" size="md" className="mt-5 w-full">
        <Link href={siteData.signIn.href}>{signIn}</Link>
      </Button>
      <div className="my-4 flex items-center gap-3 text-xs text-subtle">
        <span className="h-px flex-1 bg-border" />
        Or
        <span className="h-px flex-1 bg-border" />
      </div>
      <Form
        schema={createDestinationSchema(markets)}
        defaultValues={{ country: country ?? "" }}
        mutation={useSaveDestination()}
        submitLabel="Save"
        wideSubmit
        submitVariant="cta"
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
  );
}
