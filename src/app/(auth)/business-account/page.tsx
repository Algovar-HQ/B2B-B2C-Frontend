// coding-standard: maintained
import type { Metadata } from "next";
import { BusinessAccountView } from "@/features/business-account";

export const metadata: Metadata = {
  title: "Open a business account",
  description: "Apply with your company details to buy or sell wholesale.",
};

export default function BusinessAccountPage() {
  return <BusinessAccountView />;
}
