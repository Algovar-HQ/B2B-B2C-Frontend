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
  /** One row for the bar at the bottom of a small screen: chat as an icon first, add to cart last. */
  row?: boolean;
};

const pillClassName = "h-12 w-full rounded-full text-sm font-bold";
// Two lines fit when a 320px screen leaves too little room for one.
const rowClassName = "h-11 min-w-0 flex-1 rounded-full px-3 text-center text-sm leading-4 font-bold whitespace-normal";

/** The round buttons of the order panels of `PurchaseForm`: add to cart in orange, a quote request and chat outlined. */
export default function BuyButtons({ product, supplier, row = false }: BuyButtonsProps) {
  const { slug, inStock, minOrder } = product;
  const { isSubmitting } = useFormContext<AddToCartDetails>().formState;
  const quantity = Number(useWatch<AddToCartDetails, "quantity">({ name: "quantity" }));
  const valid = Number.isInteger(quantity) && quantity >= minOrder;
  const buttonClassName = row ? rowClassName : pillClassName;

  const buttons = [
    <Button key="cart" type="submit" variant="cta" disabled={!inStock || isSubmitting} className={buttonClassName}>
      {inStock ? "Add to cart" : "Out of stock"}
    </Button>,
    <Button key="quote" asChild variant="outline" className={`${buttonClassName} border-foreground`}>
      <Link href={`/rfq?product=${slug}${valid ? `&quantity=${quantity}` : ""}`}>Request a quote</Link>
    </Button>,
    supplier && (
      <ChatButton
        key="chat"
        pill={!row}
        iconOnly={row}
        contact={supplier}
        product={chatProduct(product)}
        className={row ? "size-11 shrink-0 rounded-full border-foreground p-0" : "h-12 w-full text-sm font-bold"}
      />
    ),
  ];

  return (
    <div className={row ? "flex items-center gap-2" : "flex flex-col gap-3"}>
      {row ? [...buttons].reverse() : buttons}
    </div>
  );
}
