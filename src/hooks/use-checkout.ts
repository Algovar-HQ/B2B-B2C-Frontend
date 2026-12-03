// coding-standard: maintained
"use client";

import { useMutation } from "@tanstack/react-query";
import { checkCheckoutDetails } from "@/lib/actions/checkout";
import { callAction } from "@/lib/callAction";

export const useCheckCheckoutDetails = () =>
  useMutation({ mutationFn: callAction(checkCheckoutDetails) });
