// coding-standard: maintained
"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { callAction } from "@/lib/callAction";
import { setSearchImage } from "@/stores/imageSearch.store";
import type { FormResult } from "@/types/form";

/** The file stays in the browser until a search API exists. */
export const useUploadSearch = () =>
  useMutation<FormResult, Error, { file: File }>({
    mutationFn: callAction(async () => ({
      error: "This search is not available yet. Your file was not uploaded.",
    })),
  });

/**
 * Opens the results of a picture, as the reference site does after an upload. The picture stays in the browser:
 * until an image search API exists, the results are the sample products.
 */
export function useImageSearch() {
  const router = useRouter();
  return (file: File) => {
    setSearchImage({ url: URL.createObjectURL(file), name: file.name });
    router.push("/image-search");
  };
}
