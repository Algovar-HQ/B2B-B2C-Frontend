// coding-standard: maintained
"use client";

import { useMutation } from "@tanstack/react-query";
import { checkRfqDetails } from "@/lib/actions/rfq";
import { callAction } from "@/lib/callAction";

export const useCheckRfqDetails = () => useMutation({ mutationFn: callAction(checkRfqDetails) });
