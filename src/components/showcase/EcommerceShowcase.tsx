"use client";

import { Check, Minus, Plus, ShieldCheck, ShoppingCart, Trash2 } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useCartStore } from "@/stores/cart.store";
import ShowcaseSection from "./ShowcaseSection";

const wholesaleTiers = [
  { range: "10–49 pcs", price: 5.6 },
  { range: "50–199 pcs", price: 4.8 },
  { range: "200+ pcs", price: 4.2 },
];

export default function EcommerceShowcase() {
  const [quantity, setQuantity] = useState(10);
  const [justAdded, setJustAdded] = useState(false);
  const { items, addItem, clearCart } = useCartStore();

  const unitPrice = quantity >= 200 ? 4.2 : quantity >= 50 ? 4.8 : 5.6;
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0,
  );

  function handleAddToCart() {
    addItem({
      productId: "demo-tee",
      title: "Custom cotton oversized t-shirt",
      unitPrice,
      quantity,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  }

  return (
    <ShowcaseSection
      id="ecommerce"
      title="Ecommerce cards, pricing tiers & order summary"
      description="Live B2B/B2C storefront patterns demonstrating price hierarchy, MOQ breaks, out-of-stock states, and cart actions."
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {/* 1. Interactive B2B/B2C Product Card */}
        <Card className="flex flex-col">
          <CardContent className="flex flex-1 flex-col gap-3 p-4">
            <div className="relative aspect-4/3 overflow-hidden rounded-xs bg-surface-muted">
              <Image
                src="/products/shirt.svg"
                alt="Custom cotton oversized t-shirt"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-contain p-3"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <Badge variant="accent">40% off</Badge>
              <Badge variant="primary">
                <ShieldCheck className="size-3" aria-hidden="true" />
                Verified supplier
              </Badge>
            </div>

            <h3 className="text-sm font-semibold leading-snug text-foreground">
              Custom cotton oversized t-shirt, blank wholesale tees (240 GSM)
            </h3>

            <div className="flex flex-wrap items-baseline gap-2">
              <span className="font-mono text-lg font-bold tabular-nums text-accent-foreground">
                ${unitPrice.toFixed(2)}
              </span>
              <span className="font-mono text-xs tabular-nums text-subtle line-through">
                $7.10
              </span>
              <span className="text-xs text-muted-foreground">/ piece</span>
            </div>

            {/* Wholesale Tier Grid */}
            <div className="grid grid-cols-3 gap-1.5 rounded-control border border-border bg-surface-muted p-2 text-center text-xs">
              {wholesaleTiers.map((tier) => (
                <div key={tier.range}>
                  <p className="font-mono font-semibold tabular-nums text-foreground">
                    ${tier.price.toFixed(2)}
                  </p>
                  <p className="text-muted-foreground">{tier.range}</p>
                </div>
              ))}
            </div>

            {/* Quantity Stepper */}
            <div className="mt-auto flex items-center justify-between gap-3 pt-2">
              <span className="text-xs font-medium text-muted-foreground">
                Qty (MOQ 10)
              </span>
              <div className="flex items-center gap-1.5">
                <Button
                  variant="outline"
                  size="icon-sm"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(10, q - 10))}
                >
                  <Minus className="size-3.5" aria-hidden="true" />
                </Button>
                <span className="w-12 text-center font-mono text-sm font-semibold tabular-nums text-foreground">
                  {quantity}
                </span>
                <Button
                  variant="outline"
                  size="icon-sm"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => q + 10)}
                >
                  <Plus className="size-3.5" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </CardContent>

          <CardFooter className="grid grid-cols-1 gap-2 px-4 pb-4 sm:grid-cols-2">
            <Button onClick={handleAddToCart} size="sm">
              {justAdded ? (
                <>
                  <Check className="size-3.5" aria-hidden="true" />
                  Added
                </>
              ) : (
                <>
                  <ShoppingCart className="size-3.5" aria-hidden="true" />
                  Add to cart
                </>
              )}
            </Button>
            <Button variant="secondary" size="sm">
              Request quote
            </Button>
          </CardFooter>
        </Card>

        {/* 2. Out-of-Stock Product Card */}
        <Card className="flex flex-col opacity-90">
          <CardContent className="flex flex-1 flex-col gap-3 p-4">
            <div className="relative aspect-4/3 overflow-hidden rounded-xs bg-surface-muted">
              <Image
                src="/products/watch.svg"
                alt="Fitness smart watch currently out of stock"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-contain p-3 opacity-60"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <Badge variant="outline">Out of stock</Badge>
              <Badge variant="default">Restocking Dec 15</Badge>
            </div>

            <h3 className="text-sm font-semibold leading-snug text-foreground">
              Wholesale fitness smart watch, customizable silicone strap
            </h3>

            <div className="flex items-baseline gap-2">
              <span className="font-mono text-lg font-bold tabular-nums text-muted-foreground">
                $9.50
              </span>
              <span className="text-xs text-muted-foreground">MOQ: 5 pcs</span>
            </div>

            <p className="mt-auto text-xs text-muted-foreground">
              Out-of-stock state pairs a disabled CTA with explicit availability text—never color alone.
            </p>
          </CardContent>

          <CardFooter className="grid grid-cols-1 gap-2 px-4 pb-4 sm:grid-cols-2">
            <Button disabled size="sm">
              Out of stock
            </Button>
            <Button variant="outline" size="sm">
              Notify me
            </Button>
          </CardFooter>
        </Card>

        {/* 3. Live Order / Checkout Summary Box */}
        <Card className="flex flex-col">
          <CardHeader className="p-4 pb-0">
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="text-base">Order summary</CardTitle>
              <Badge variant={totalCount > 0 ? "primary" : "default"}>
                {totalCount} pcs
              </Badge>
            </div>
            <CardDescription>
              Live Zustand cart preview showing B2B totals.
            </CardDescription>
          </CardHeader>

          <CardContent className="flex-1 space-y-3 p-4 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Items subtotal</span>
              <span className="font-mono font-semibold tabular-nums text-foreground">
                ${subtotal.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Wholesale discount</span>
              <span className="font-mono font-medium tabular-nums text-accent-foreground">
                {subtotal > 0 ? "-$12.00" : "$0.00"}
              </span>
            </div>
            <div className="flex justify-between border-t border-border pt-3">
              <span className="font-semibold text-foreground">Estimated total</span>
              <span className="font-mono text-base font-bold tabular-nums text-foreground">
                ${Math.max(0, subtotal - (subtotal > 0 ? 12 : 0)).toFixed(2)}
              </span>
            </div>
          </CardContent>

          <CardFooter className="flex-col items-stretch gap-2 px-4 pb-4">
            <Button disabled={totalCount === 0}>Proceed to checkout</Button>
            <Button
              variant="ghost"
              size="sm"
              disabled={totalCount === 0}
              onClick={clearCart}
            >
              <Trash2 className="size-3.5" aria-hidden="true" />
              Clear summary
            </Button>
          </CardFooter>
        </Card>
      </div>
    </ShowcaseSection>
  );
}
