import { Alert } from "@/components/ui/alert";
import ShowcaseSection from "./ShowcaseSection";

export default function FeedbackShowcase() {
  return (
    <ShowcaseSection
      id="feedback"
      title="Feedback and status"
      description="Four clearly separated states using only neutral, primary, and accent tokens plus Lucide icons."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <Alert tone="info" title="Order update">
          Your supplier confirmed the shipping schedule.
        </Alert>
        <Alert tone="success" title="Sample approved">
          The sample passed inspection and is ready for production.
        </Alert>
        <Alert tone="warning" title="Low stock">
          Only 12 pieces remain at this wholesale tier.
        </Alert>
        <Alert tone="error" title="Payment failed">
          Check your card details and try again.
        </Alert>
      </div>
    </ShowcaseSection>
  );
}
