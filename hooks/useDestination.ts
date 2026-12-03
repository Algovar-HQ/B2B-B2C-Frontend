// coding-standard: maintained
"use client";

import { useMutation } from "@tanstack/react-query";
import { saveDestination } from "@/lib/actions/destination";
import { callAction } from "@/lib/callAction";

export const useSaveDestination = () => useMutation({ mutationFn: callAction(saveDestination) });
