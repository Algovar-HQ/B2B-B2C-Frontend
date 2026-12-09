// coding-standard: maintained
import type { ChatContact, ChatProduct } from "@/types/chat";

/** Only what the chat window needs of a supplier, so a page does not send the whole supplier to the browser. */
export const chatContact = (supplier: ChatContact): ChatContact => ({
  slug: supplier?.slug,
  name: supplier?.name,
  responseTime: supplier?.responseTime,
  logo: supplier?.logo,
});

/** Only what the product bar and the product card of the chat need. */
export const chatProduct = (product: ChatProduct): ChatProduct => ({
  slug: product?.slug,
  title: product?.title,
  image: product?.image,
  price: product?.price,
  moq: product?.moq,
});
