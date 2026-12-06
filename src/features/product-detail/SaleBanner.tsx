// coding-standard: maintained
import { Text } from "@/components/ui";

/** Pink strip with a red SALE tag above a discounted product, as the reference site shows its sales. */
export default function SaleBanner({ discountLabel }: { discountLabel: string }) {
  return (
    <div className="flex h-11.5 items-center gap-2 bg-(image:--surface-sale-banner)">
      {/* The slanted right edge of the tag. */}
      <Text className="flex h-full items-center bg-sale pr-5 pl-3 text-xl font-black text-primary-foreground italic [clip-path:polygon(0_0,100%_0,86%_100%,0_100%)]">
        SALE
      </Text>
      <Text className="text-sm leading-4.5 font-semibold">{discountLabel} for a limited time</Text>
    </div>
  );
}
