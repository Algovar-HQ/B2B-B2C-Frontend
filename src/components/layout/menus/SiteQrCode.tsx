// coding-standard: maintained
"use client";

import QRCode from "qrcode";
import { useEffect, useState } from "react";

/** QR code of this site's address, drawn in the browser where the address is known. */
export default function SiteQrCode({ label }: { label: string }) {
  const [svg, setSvg] = useState("");

  useEffect(() => {
    QRCode.toString(window.location.origin, { type: "svg", margin: 1 }).then(setSvg, () => setSvg(""));
  }, []);

  return (
    <div
      role="img"
      aria-label={label}
      className="size-22 shrink-0 overflow-hidden rounded-control border border-border bg-media [&_svg]:size-full"
      // The library returns SVG markup built from our own address only.
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
