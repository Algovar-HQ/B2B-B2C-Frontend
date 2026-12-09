// coding-standard: maintained
import { create } from "zustand";

/** Picture of the image search: a file of the buyer (kept in the browser) or the picture of a product. */
export type SearchImage = { url: string; name: string };

export const useImageSearchStore = create<{ image: SearchImage | null }>(() => ({ image: null }));

/** Takes the place of the last picture. A file the buyer chose is let go of once replaced. */
export function setSearchImage(image: SearchImage) {
  useImageSearchStore.setState(({ image: previous }) => {
    if (previous?.url.startsWith("blob:") && previous.url !== image.url) URL.revokeObjectURL(previous.url);
    return { image };
  });
}
