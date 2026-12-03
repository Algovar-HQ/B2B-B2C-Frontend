// coding-standard: maintained
import type { Metadata } from "next";
import { SourcingPanel, UploadSearchForm } from "@/components/sourcing";

export const metadata: Metadata = { title: "Image Search", robots: { index: false } };

export default function ImageSearchPage() {
  return (
    <SourcingPanel
      title="Image Search"
      description="Choose a photo to find the same or similar products."
    >
      <UploadSearchForm kind="image" />
    </SourcingPanel>
  );
}
