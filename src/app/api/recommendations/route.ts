// coding-standard: maintained
import type { NextRequest } from "next/server";
import { productSearchSchema } from "@/schemas/productSearch.schema";
import { searchProducts } from "@/services/products";

/** A page of the home feed, read in the browser by `useRecommendations`. */
export async function GET(request: NextRequest) {
  const page = request.nextUrl.searchParams.get("page");
  return Response.json(await searchProducts(productSearchSchema.parse({ page })));
}
