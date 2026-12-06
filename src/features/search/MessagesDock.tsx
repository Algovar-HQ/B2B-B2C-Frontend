// coding-standard: maintained
import { MessageSquareText } from "lucide-react";
import Link from "next/link";
import type { SearchText } from "@/types/searchText";

/** Messages, docked at the bottom right of the results on larger screens. */
export default function MessagesDock({ text }: { text: SearchText["messages"] }) {
  return (
    <Link
      href={text.href}
      className="fixed right-15 bottom-4 z-dropdown hidden h-11 w-52 items-center gap-3 rounded-xl bg-surface px-4 text-base shadow-float hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring sm:flex"
    >
      <MessageSquareText aria-hidden="true" className="size-5" />
      {text.label}
    </Link>
  );
}
