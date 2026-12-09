// coding-standard: maintained
"use client";

import { Badge, Button, Paragraph } from "@/components/ui";
import { useSendStoreForReview } from "@/hooks/queries/use-business-account";
import { formatDate } from "@/lib/formatDate";
import type { Business } from "@/types/business";

const statuses = {
  pending: { label: "Under review", badge: "outline" },
  approved: { label: "Approved", badge: "default" },
  rejected: { label: "Rejected", badge: "accent" },
} as const satisfies Record<Business["status"], { label: string; badge: string }>;

/** Where the review of the company or store stands, and what the user can do about it. */
export default function BusinessReviewStatus({ business }: { business: Business }) {
  const resend = useSendStoreForReview(business?.id ?? "");
  const status = statuses[business?.status] ?? statuses.pending;
  const kind = business?.kind === "store" ? "store" : "company";
  const exemption = business?.taxExemption;

  return (
    <div className="mb-6 flex flex-col items-start gap-2">
      <Badge variant={status.badge}>{status.label}</Badge>
      {exemption && (
        <Paragraph>
          Your company buys without tax
          {exemption?.reference && ` under exemption ${exemption.reference}`}
          {exemption?.until && ` until ${formatDate(exemption.until)}`}.
        </Paragraph>
      )}
      {business?.status === "pending" && (
        <Paragraph tone="muted">
          We check the details of your {kind}. Business features open after approval.
        </Paragraph>
      )}
      {business?.status === "rejected" && business?.rejectionReason && (
        <Paragraph>{business.rejectionReason}</Paragraph>
      )}
      {business?.status === "rejected" &&
        (kind === "store" ? (
          <Button variant="secondary" isLoading={resend.isPending} onClick={() => resend.mutate()}>
            Send for review again
          </Button>
        ) : (
          <Paragraph tone="muted">
            Correct the details below, then contact us to check them again.
          </Paragraph>
        ))}
    </div>
  );
}
