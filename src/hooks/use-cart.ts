// coding-standard: maintained
"use client";

import { useMutation } from "@tanstack/react-query";
import { addToCart, removeFromCart, updateCartQuantity } from "@/lib/actions/cart";
import { callAction } from "@/lib/callAction";

export const useAddToCart = () => useMutation({ mutationFn: callAction(addToCart) });

export const useUpdateCartQuantity = () =>
  useMutation({ mutationFn: callAction(updateCartQuantity) });

export const useRemoveFromCart = () => useMutation({ mutationFn: callAction(removeFromCart) });
