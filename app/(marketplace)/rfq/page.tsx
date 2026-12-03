// coding-standard: maintained
import type { Metadata } from "next";
import { Suspense } from "react";
import { RfqView } from "@/components/rfq";
import { Alert } from "@/components/ui";

export const metadata: Metadata = {
  title: "Request a quote — B2B / B2C",
  description: "Describe the product and quantity you need for a supplier quote.",
};

export default function RfqPage({ searchParams }: PageProps<"/rfq">) {
  return (
    <div className="flex max-w-4xl flex-col gap-6">
      <div>
        <h1 className="text-xl font-semibold text-foreground">Request a quote</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Describe what you need. Suppliers reply with a price, terms and how long the quote is valid.
        </p>
      </div>
      <Alert title="Requests cannot be sent yet">
        You can fill in and check your request. Nothing is saved.
      </Alert>
      <Suspense
        fallback={
          <p role="status" className="text-sm text-muted-foreground">
            Loading the form
          </p>
        }
      >
        <RfqView searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
