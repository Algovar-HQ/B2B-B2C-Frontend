// coding-standard: maintained
import type { Metadata } from "next";
import { SourcingPanel, UploadSearchForm } from "@/components/sourcing";

export const metadata: Metadata = { title: "Search with File", robots: { index: false } };

export default function FileSearchPage() {
  return (
    <SourcingPanel
      title="Search with File"
      description="Choose a product list or specification to find matching products."
    >
      <UploadSearchForm kind="document" />
    </SourcingPanel>
  );
}
