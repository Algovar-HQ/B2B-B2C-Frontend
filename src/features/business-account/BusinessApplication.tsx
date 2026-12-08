// coding-standard: maintained
"use client";

import { ArrowLeft } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import SignOutButton from "@/components/layout/SignOutButton";
import { Button, Paragraph, Text, Title } from "@/components/ui";
import type { ContactDetails, VerificationDetails } from "@/schemas/businessAccount.schema";
import type { Market } from "@/types/market";
import ApplicationCodeForm from "./ApplicationCodeForm";
import ContactForm from "./ContactForm";
import VerificationForm from "./VerificationForm";

type BusinessApplicationProps = {
  markets: Market[];
  /** Name of the signed-in person; undefined for a visitor. */
  signedInAs?: string;
};

/**
 * Three steps. The hidden ones stay mounted, so going back loses nothing. The second one creates the account,
 * so the third, the code from the email, has no way back.
 */
export default function BusinessApplication({ markets, signedInAs }: BusinessApplicationProps) {
  const [contact, setContact] = useState<ContactDetails>();
  const [details, setDetails] = useState<VerificationDetails>();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const firstStep = useRef<HTMLElement>(null);
  const secondStep = useRef<HTMLElement>(null);
  const thirdStep = useRef<HTMLElement>(null);

  useEffect(() => {
    // Not on the first visit, when nothing has been entered yet.
    if (contact) [firstStep, secondStep, thirdStep][step - 1].current?.focus();
  }, [step, contact]);

  // The code of the last step signs the applicant in, so only a session from before the application stops it.
  if (signedInAs !== undefined && !contact) {
    return (
      <section aria-label="Open a business account" className="flex flex-col items-start gap-4">
        <Title level={1}>Open a business account</Title>
        <Paragraph tone="muted">
          You are signed in{signedInAs && <> as <Text strong>{signedInAs}</Text></>}. A business account starts
          with its own sign-up: sign out, then apply with the email of your company.
        </Paragraph>
        <SignOutButton className="-ml-3.5" />
      </section>
    );
  }

  return (
    <>
      <section
        ref={firstStep}
        tabIndex={-1}
        aria-label="Open a business account"
        hidden={step !== 1}
        className="flex flex-col gap-6 outline-none"
      >
        <div>
          <Paragraph size="xs" tone="muted">Step 1 of 3</Paragraph>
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
            <Paragraph size="xs" tone="muted">Step 2 of 3</Paragraph>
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
            onRegistered={(company) => {
              setDetails(company);
              setStep(3);
            }}
          />
        </section>
      )}

      {contact && details && (
        <section
          ref={thirdStep}
          tabIndex={-1}
          aria-label="Verify your email"
          hidden={step !== 3}
          className="flex flex-col gap-6 outline-none"
        >
          <div>
            <Paragraph size="xs" tone="muted">Step 3 of 3</Paragraph>
            <Title level={1}>Verify your email</Title>
            <Paragraph tone="muted" className="mt-1">
              We sent a 6-digit code to <Text strong>{contact.email}</Text>. The application goes
              to our team after it.
            </Paragraph>
          </div>
          <ApplicationCodeForm contact={contact} details={details} />
        </section>
      )}
    </>
  );
}
