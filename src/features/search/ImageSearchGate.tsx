// coding-standard: maintained
"use client";

import { useEffect, type ReactNode } from "react";
import { setSearchImage, useImageSearchStore, type SearchImage } from "@/stores/imageSearch.store";

type ImageSearchGateProps = {
  /** Picture of the product the search starts from, when the URL names one. */
  image?: SearchImage;
  /** Shown while there is no picture: after a reload the buyer's file is gone. */
  upload: ReactNode;
  children: ReactNode;
};

/** Results of the picture, or the upload area while there is none. A product's picture goes to the header box too. */
export default function ImageSearchGate({ image, upload, children }: ImageSearchGateProps) {
  const stored = useImageSearchStore((state) => state.image);
  const url = image?.url;
  const name = image?.name;

  useEffect(() => {
    if (url && name !== undefined) setSearchImage({ url, name });
  }, [url, name]);

  return url || stored ? children : upload;
}
