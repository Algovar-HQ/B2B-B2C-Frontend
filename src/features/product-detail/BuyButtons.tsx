// coding-standard: maintained
"use client";

import Link from "next/link";
import { useFormContext, useWatch } from "react-hook-form";
import { ChatButton } from "@/components/supplier";
import { Button } from "@/components/ui";
import type { AddToCartDetails } from "@/schemas/cart.schema";
import { chatProduct } from "@/lib/chatTopics";
import type { ChatContact } from "@/types/chat";
import type { ProductDetail } from "@/types/product";

type BuyButtonsProps = {
  product: Pick<ProductDetail, "slug" | "inStock" | "minOrder" | "title" | "image" | "price" | "moq">;
  supplier?: ChatContact;
};

const pillClassName = "h-12 w-full rounded-full text-sm font-bold";

/** The round buttons of the order panels of `PurchaseForm`: add to cart in orange, a quote request and chat outlined. */
export default function BuyButtons({ product, supplier }: BuyButtonsProps) {
  const { slug, inStock, minOrder } = product;
  const { isSubmitting } = useFormContext<AddToCartDetails>().formState;
  const quantity = Number(useWatch<AddToCartDetails, "quantity">({ name: "quantity" }));
  const valid = Number.isInteger(quantity) && quantity >= minOrder;

  return (
    <div className="flex flex-col gap-3">
      <Button type="submit" variant="cta" disabled={!inStock || isSubmitting} className={pillClassName}>
        {inStock ? "Add to cart" : "Out of stock"}
      </Button>
      <Button asChild variant="outline" className={`${pillClassName} border-foreground`}>
        <Link href={`/rfq?product=${slug}${valid ? `&quantity=${quantity}` : ""}`}>Request a quote</Link>
      </Button>
      {supplier && (
        <ChatButton pill contact={supplier} product={chatProduct(product)} className="h-12 w-full text-sm font-bold" />
      )}
    </div>
  );
}
