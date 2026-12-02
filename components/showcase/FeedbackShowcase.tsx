import { Alert } from "@/components/ui";
import ShowcaseSection from "./ShowcaseSection";

export default function FeedbackShowcase() {
  return (
    <ShowcaseSection
      id="feedback"
      title="Feedback and status"
      description="Four states built only from the neutral, primary and accent tokens."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <Alert tone="info" title="Order update">
          Your supplier confirmed the shipping date.
        </Alert>
        <Alert tone="success" title="Sample approved">
          The sample is ready for production.
        </Alert>
        <Alert tone="warning" title="Low stock">
          Only 12 pieces left at this price.
        </Alert>
        <Alert tone="error" title="Payment failed">
          Check your card details and try again.
        </Alert>
      </div>
    </ShowcaseSection>
  );
}
