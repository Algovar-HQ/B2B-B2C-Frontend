// coding-standard: maintained
import type { NextRequest } from "next/server";
import { getSearchSuggestions } from "@/lib/data/products";

/** Suggestions for the search box, read in the browser by `useSearchSuggestions`. */
export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q")?.trim().slice(0, 100) ?? "";
  return Response.json(query.length < 2 ? [] : await getSearchSuggestions(query));
}
