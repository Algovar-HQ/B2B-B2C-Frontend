// coding-standard: maintained
import { Paragraph, Text } from "@/components/ui";
import type { ProductDetail } from "@/types/product";

/** Red discount badge with the old price struck through, above the prices, as on the reference site. */
export default function DiscountLine({ product }: { product: Pick<ProductDetail, "discountLabel" | "originalPrice"> }) {
  if (!product?.discountLabel) return null;
  return (
    <Paragraph className="flex items-center gap-2">
      <Text className="rounded-xs bg-sale px-1 py-0.5 text-xs leading-4 font-semibold text-primary-foreground">
        {product?.discountLabel}
      </Text>
      {product?.originalPrice && <Text tone="subtle" className="line-through">{product?.originalPrice}</Text>}
    </Paragraph>
  );
}
