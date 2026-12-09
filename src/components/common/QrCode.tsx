// coding-standard: maintained
"use client";

import QRCode from "qrcode";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type QrCodeProps = {
  /** Without it, the address of this site, which only the browser knows. */
  value?: string;
  label: string;
  /** Sizes it, such as `size-22`. */
  className: string;
};

/** QR code drawn in the browser. */
export default function QrCode({ value, label, className }: QrCodeProps) {
  const [svg, setSvg] = useState("");

  useEffect(() => {
    QRCode.toString(value ?? window.location.origin, { type: "svg", margin: 1 }).then(
      setSvg,
      () => setSvg(""),
    );
  }, [value]);

  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "shrink-0 overflow-hidden rounded-control border border-border bg-media [&_svg]:size-full",
        className,
      )}
      // The library returns SVG markup it drew itself; the value is only encoded in it.
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
