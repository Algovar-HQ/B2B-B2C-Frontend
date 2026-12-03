// coding-standard: maintained
"use client";

import { ArrowLeft } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button, Paragraph, Title } from "@/components/ui";
import type { ContactDetails } from "@/schemas/businessAccount.schema";
import type { Market } from "@/types/market";
import ContactForm from "./ContactForm";
import VerificationForm from "./VerificationForm";

/** Two steps. The hidden one stays mounted, so going back loses nothing. */
export default function BusinessApplication({ markets }: { markets: Market[] }) {
  const [contact, setContact] = useState<ContactDetails>();
  const [step, setStep] = useState<1 | 2>(1);
  const secondStep = useRef<HTMLElement>(null);

  useEffect(() => {
    if (step === 2) secondStep.current?.focus();
  }, [step]);

  return (
    <>
      <section hidden={step !== 1} className="flex flex-col gap-6">
        <div>
          <Paragraph size="xs" tone="muted">Step 1 of 2</Paragraph>
          <Title level={1}>Open a business account</Title>
          <Paragraph tone="muted" className="mt-1">
            Tell us how to reach your company. We review every application.
          </Paragraph>
        </div>
        <ContactForm
          markets={markets}
          onContinue={(details) => {
            setContact(details);
            setStep(2);
          }}
        />
      </section>

      {contact && (
        <section
          ref={secondStep}
          tabIndex={-1}
          aria-label="Verify your business"
          hidden={step !== 2}
          className="flex flex-col gap-6 outline-none"
        >
          <div>
            <Button variant="ghost" size="sm" onClick={() => setStep(1)} className="mb-2 -ml-3.5">
              <ArrowLeft aria-hidden="true" className="size-4" />
              Back
            </Button>
            <Paragraph size="xs" tone="muted">Step 2 of 2</Paragraph>
            <Title level={1}>Verify your business</Title>
            <Paragraph tone="muted" className="mt-1">
              We check that your company is registered and that you may act for it.
            </Paragraph>
          </div>
          <VerificationForm
            // Another country means other numbers and documents, so the form starts again.
            key={contact.country}
            contact={contact}
            market={markets.find(({ country }) => country === contact.country)}
          />
        </section>
      )}
    </>
  );
}
