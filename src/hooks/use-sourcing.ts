// coding-standard: maintained
"use client";

import { useMutation } from "@tanstack/react-query";
import { callAction } from "@/lib/callAction";
import type { FormResult } from "@/types/form";

/** The file stays in the browser until a search API exists. */
export const useUploadSearch = () =>
  useMutation<FormResult, Error, { file: File }>({
    mutationFn: callAction(async () => ({
      error: "This search is not available yet. Your file was not uploaded.",
    })),
  });
