// coding-standard: maintained
"use client";

import Link from "next/link";
import { Form } from "@/components/common";
import { Button, Paragraph, Title } from "@/components/ui";
import { useProfile } from "@/hooks/queries/use-account";
import { useSaveDestination } from "@/hooks/use-destination";
import { siteData } from "@/lib/site";
import { sanitize } from "@/lib/utils";
import { createDestinationSchema } from "@/schemas/destination.schema";
import type { Market } from "@/types/market";
import CountryCombobox, { type CountryOption } from "./CountryCombobox";

type DestinationPickerProps = {
  markets: Market[];
  countries?: { suggested?: CountryOption[]; others?: CountryOption[] };
  country?: string;
  postalCode?: string;
};

/** Content of the delivery country panel: sign in for an address, or pick a country. */
export default function DestinationPicker({ markets, countries, country, postalCode }: DestinationPickerProps) {
  const text = siteData.menus.destination;
  const { data: profile } = useProfile();
  const suggested = sanitize(countries?.suggested, "array");
  const others = sanitize(countries?.others, "array");
  const codes = [...suggested, ...others].map((option) => option?.value);

  return (
    // The mobile menu closes when a form inside it is submitted. This one must stay open for errors.
    <div className="flex flex-col" onSubmit={(event) => event.stopPropagation()}>
      <Title level={4} as="p" className="leading-6 font-bold">{text?.title}</Title>
      {/* One line as on alibaba.com: Inter runs a little wider than its font. */}
      <Paragraph className="mt-2 leading-5.5 whitespace-nowrap tracking-tight">{text?.text}</Paragraph>
      <Button asChild variant="cta" size="md" className="mt-5 w-full">
        <Link href={profile ? "/account/addresses" : siteData.signIn.href}>{text?.signIn}</Link>
      </Button>
      <div className="my-4 flex items-center gap-3 text-xs text-subtle">
        <span className="h-px flex-1 bg-border" />
        Or
        <span className="h-px flex-1 bg-border" />
      </div>
      <Form
        schema={createDestinationSchema(codes, markets)}
        defaultValues={{ country: country ?? "", postalCode: postalCode ?? "" }}
        mutation={useSaveDestination()}
        submitLabel="Save"
        wideSubmit
        submitVariant="cta"
        sections={[
          {
            fields: [
              {
                name: "country",
                type: "custom",
                label: "Destination country",
                hideLabel: true,
                render: (control) => (
                  <CountryCombobox
                    {...control}
                    suggested={suggested}
                    others={others}
                    text={text}
                  />
                ),
              },
              {
                name: "postalCode",
                type: "text",
                label: text?.postalCode,
                hideLabel: true,
                inputProps: { placeholder: `Enter ${text?.postalCode}`, autoComplete: "postal-code", className: "h-9.5 focus-visible:outline-offset-0 focus-visible:outline-foreground" },
              },
            ],
          },
        ]}
      />
    </div>
  );
}
