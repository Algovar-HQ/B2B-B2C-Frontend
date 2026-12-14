// coding-standard: maintained
"use client";

import { useMutation } from "@tanstack/react-query";
import {
  addMinimumToCart,
  addToCart,
  changeCartOptions,
  moveToWishlist,
  removeFromCart,
  setCartSelection,
  updateCartQuantity,
} from "@/lib/actions/cart";
import { callAction } from "@/lib/callAction";

export const useAddToCart = () => useMutation({ mutationFn: callAction(addToCart) });

export const useAddMinimumToCart = () => useMutation({ mutationFn: callAction(addMinimumToCart) });

export const useUpdateCartQuantity = () =>
  useMutation({ mutationFn: callAction(updateCartQuantity) });

export const useRemoveFromCart = () => useMutation({ mutationFn: callAction(removeFromCart) });

export const useSetCartSelection = () => useMutation({ mutationFn: callAction(setCartSelection) });

export const useChangeCartOptions = () => useMutation({ mutationFn: callAction(changeCartOptions) });

export const useMoveToWishlist = () => useMutation({ mutationFn: callAction(moveToWishlist) });
