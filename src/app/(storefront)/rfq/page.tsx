// coding-standard: maintained
import type { Metadata } from "next";
import { Suspense } from "react";
import { LoadingText } from "@/components/common";
import { RfqView } from "@/features/rfq";
import { Alert, Paragraph, Title } from "@/components/ui";

export const metadata: Metadata = {
  title: "Request a quote",
  description: "Describe the product and quantity you need for a supplier quote.",
};

export default function RfqPage({ searchParams }: PageProps<"/rfq">) {
  return (
    <div className="flex max-w-4xl flex-col gap-6">
      <div>
        <Title level={1}>Request a quote</Title>
        <Paragraph tone="muted" className="mt-1">
          Describe what you need. Suppliers reply with a price, terms and how long the quote is valid.
        </Paragraph>
      </div>
      <Alert title="Requests cannot be sent yet">
        You can fill in and check your request. Nothing is saved.
      </Alert>
      <Suspense fallback={<LoadingText>Loading the form</LoadingText>}>
        <RfqView searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
