// coding-standard: maintained
"use client";

import { useMutation } from "@tanstack/react-query";
import { askAiMode } from "@/lib/actions/aiMode";
import { callAction } from "@/lib/callAction";
import type { FormResult } from "@/types/form";

export const useAskAiMode = () => useMutation({ mutationFn: callAction(askAiMode) });

/** The file stays in the browser until a search API exists. */
export const useUploadSearch = () =>
  useMutation<FormResult, Error, { file: File }>({
    mutationFn: callAction(async () => ({
      error: "This search is not available yet. Your file was not uploaded.",
    })),
  });
