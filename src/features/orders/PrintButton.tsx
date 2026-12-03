// coding-standard: maintained
"use client";

import { Printer } from "lucide-react";
import { Button } from "@/components/ui";

/** The browser can also save the page as a PDF. */
export default function PrintButton() {
  return (
    <Button variant="outline" onClick={() => window.print()}>
      <Printer aria-hidden="true" className="size-4" />
      Print or save as PDF
    </Button>
  );
}
