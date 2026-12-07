// coding-standard: maintained
import { Text } from "@/components/ui";
import { cn } from "@/lib/utils";

/**
 * Red SALE ticket in front of the title of a discounted product, as the cart of the reference site shows it: a gradient
 * with a small notch on the right edge. `className` sizes it.
 */
export default function SaleTag({ className }: { className?: string }) {
  return (
    <Text
      className={cn(
        "mr-1 inline-flex items-center rounded-xs bg-(image:--surface-sale-tag) px-1 align-top font-bold text-primary-foreground [mask:radial-gradient(circle_at_right,transparent_2px,black_2.5px)]",
        className,
      )}
    >
      SALE
    </Text>
  );
}
