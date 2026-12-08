// coding-standard: maintained
import { NotFoundMessage } from "@/components/common";

export default function QuoteNotFound() {
  return (
    <NotFoundMessage
      title="Quote request not found"
      text="Check the number, or see all your requests."
      href="/account/quotes"
      linkLabel="See your requests"
    />
  );
}
