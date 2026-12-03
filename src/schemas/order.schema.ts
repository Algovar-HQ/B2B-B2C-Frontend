// coding-standard: maintained
import { z } from "zod";
import { uploadedFile, urlText, wholeNumberText } from "@/schemas/fields.schema";
import { orderGroups, type OrderGroup } from "@/lib/orderStatus";
import type { Order } from "@/types/order";

/** URL search params of the order list. */
export const orderSearchSchema = z.object({
  status: z.enum(orderGroups.map(({ value }) => value) as [OrderGroup, ...OrderGroup[]]).catch("all"),
  q: urlText,
});

/** What the buyer can do with an order or a quote without a form. */
export const orderChangeSchema = z.object({
  id: z.string(),
  change: z.enum(["pay", "cancel", "confirmDelivery", "acceptQuote", "closeRequest"]),
});

export type OrderChange = z.infer<typeof orderChangeSchema>;

type ReturnLine = Pick<Order["lines"][number], "slug" | "quantity">;

export const createReturnSchema = (lines: ReturnLine[]) =>
  z
    .object({
      slug: z.string().refine((slug) => lines.some((line) => line.slug === slug), "Choose an item."),
      quantity: wholeNumberText,
      reason: z.enum(
        ["damaged", "defective", "wrong", "missing", "different", "changed"],
        "Choose a reason.",
      ),
      resolution: z.enum(["refund", "replacement"], "Choose what you would like."),
      details: z
        .string()
        .trim()
        .min(20, "Describe the problem in at least 20 characters.")
        .max(2000, "Use 2000 characters or fewer."),
    })
    .superRefine(({ slug, quantity }, context) => {
      const ordered = lines.find((line) => line.slug === slug)?.quantity;
      if (ordered !== undefined && Number(quantity) > ordered) {
        context.addIssue({
          code: "custom",
          path: ["quantity"],
          message: `You ordered ${ordered}.`,
        });
      }
    });

/** The form also takes evidence, which the Server Action never gets. */
export const createReturnFormSchema = (lines: ReturnLine[]) =>
  createReturnSchema(lines).safeExtend({
    evidence: uploadedFile(
      ["image/jpeg", "image/png", "image/webp", "application/pdf"],
      "Choose a JPG, PNG, WebP or PDF file.",
    ).optional(),
  });

export type ReturnDetails = z.infer<ReturnType<typeof createReturnSchema>>;
export type ReturnFormDetails = z.infer<ReturnType<typeof createReturnFormSchema>>;
