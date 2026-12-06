// coding-standard: maintained
import { BadgeCheck } from "lucide-react";
import { Text } from "@/components/ui";

/** Bold italic "Verified" with a check, for a supplier the marketplace has checked. */
export default function VerifiedMark() {
  return (
    <Text strong className="inline-flex items-center gap-0.5 italic">
      <BadgeCheck aria-hidden="true" className="size-4 text-primary" />
      Verified
    </Text>
  );
}
