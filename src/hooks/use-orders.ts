// coding-standard: maintained
"use client";

import { useMutation } from "@tanstack/react-query";
import { changeOrder, reorder, requestReturn } from "@/lib/actions/orders";
import { callAction } from "@/lib/callAction";
import type { ReturnFormDetails } from "@/schemas/order.schema";
import type { FormResult } from "@/types/form";

export const useReorder = () => useMutation({ mutationFn: callAction(reorder) });

export const useChangeOrder = () => useMutation({ mutationFn: callAction(changeOrder) });

/** The evidence stays in the browser until a storage API exists. */
export const useRequestReturn = (orderId: string) =>
  useMutation<FormResult, Error, ReturnFormDetails>({
    mutationFn: ({ slug, quantity, reason, resolution, details }) =>
      callAction(requestReturn)({ orderId, slug, quantity, reason, resolution, details }),
  });
