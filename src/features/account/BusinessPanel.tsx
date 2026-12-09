// coding-standard: maintained
"use client";

import Link from "next/link";
import { ErrorMessage, LoadingText, Panel } from "@/components/common";
import { Button, Paragraph } from "@/components/ui";
import { useBusiness } from "@/hooks/queries/use-business-account";
import { sanitize } from "@/lib/utils";
import type { Market } from "@/types/market";
import BusinessForm from "./BusinessForm";
import BusinessReviewStatus from "./BusinessReviewStatus";

/** The company or store of the account in settings, the way to finish the application, or to apply. */
export default function BusinessPanel({ markets }: { markets?: Market[] }) {
  const { role, business, isLoading, isError, refetch } = useBusiness();
  const market = sanitize(markets, "array").find((option) => option?.country === business?.country);

  return (
    <Panel title="Business account">
      {!role ? (
        <>
          <Paragraph tone="muted" className="mb-4">
            Companies get wholesale prices and order references after approval.
          </Paragraph>
          <Button asChild variant="secondary">
            <Link href="/business-account">Apply for a business account</Link>
          </Button>
        </>
      ) : isLoading ? (
        <LoadingText>Loading your business</LoadingText>
      ) : isError ? (
        <ErrorMessage retry={() => refetch()} />
      ) : !business ? (
        <>
          <Paragraph tone="muted" className="mb-4">
            Your business account has no {role === "sell" ? "store" : "company"} yet.
          </Paragraph>
          <Button asChild variant="secondary">
            <Link href="/business-account">Finish your application</Link>
          </Button>
        </>
      ) : (
        <>
          <BusinessReviewStatus business={business} />
          <BusinessForm business={business} market={market} />
        </>
      )}
    </Panel>
  );
}
