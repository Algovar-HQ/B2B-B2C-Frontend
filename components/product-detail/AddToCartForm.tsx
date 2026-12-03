// coding-standard: maintained
"use client";

import Link from "next/link";
import { useActionState, type ReactNode } from "react";
import { Alert, Button, Input } from "@/components/ui";
import { addToCart } from "@/lib/actions/cart";

type AddToCartFormProps = {
  slug: string;
  inStock: boolean;
  children: ReactNode;
};

/** Wraps the option and quantity fields, and confirms the result. */
export default function AddToCartForm({ slug, inStock, children }: AddToCartFormProps) {
  const [state, formAction, pending] = useActionState(addToCart, undefined);

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <Input type="hidden" name="slug" value={slug} />
      {children}
      <div className="sticky bottom-0 flex flex-col gap-2 bg-surface py-2">
        {state && (
          <Alert tone={state.tone} title={state.message}>
            {state.tone === "success" && (
              <Link
                href="/cart"
                className="font-medium text-primary hover:underline focus-visible:outline-2 focus-visible:outline-ring"
              >
                View cart
              </Link>
            )}
          </Alert>
        )}
        <Button type="submit" disabled={!inStock || pending}>
          {inStock ? "Add to cart" : "Out of stock"}
        </Button>
      </div>
    </form>
  );
}
