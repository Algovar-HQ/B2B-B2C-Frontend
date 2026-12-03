// coding-standard: maintained
import type { Metadata } from "next";
import { AiModeForm, SourcingPanel } from "@/components/sourcing";

export const metadata: Metadata = { title: "AI Mode", robots: { index: false } };

export default function AiModePage() {
  return (
    <SourcingPanel
      title="AI Mode"
      description="Describe the product in your own words, with quantity, material and budget."
    >
      <AiModeForm />
    </SourcingPanel>
  );
}
