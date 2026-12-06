// coding-standard: maintained
import type { SimpleIcon } from "simple-icons";
import { cn } from "@/lib/utils";

type BrandIconProps = {
  icon: SimpleIcon;
  /** In the brand's own color; otherwise in the color of the text. */
  colored?: boolean;
  className?: string;
};

/** Logo of another company, such as a payment method or a social network. */
export default function BrandIcon({ icon, colored = false, className }: BrandIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      role="img"
      aria-label={icon.title}
      className={cn("fill-current", className)}
      style={colored ? { fill: `#${icon.hex}` } : undefined}
    >
      <path d={icon.path} />
    </svg>
  );
}
