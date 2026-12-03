// coding-standard: maintained
import { Camera, FileText } from "lucide-react";
import Form from "next/form";
import Link from "next/link";
import { Button, Input, Label } from "@/components/ui";

type SearchBarProps = {
  placeholder: string;
  suggestions: string[];
  buttonLabel: string;
};

const tools = [
  { label: "Image Search", href: "/image-search", Icon: Camera },
  { label: "Search with File", href: "/file-search", Icon: FileText },
];

export default function SearchBar({
  placeholder,
  suggestions,
  buttonLabel,
}: SearchBarProps) {
  return (
    <Form action="/search" role="search" className="mx-auto w-full max-w-3xl">
      <div className="rounded-xl border-2 border-primary bg-surface p-3">
        <Label htmlFor="site-search" className="sr-only">
          Search products
        </Label>
        <Input
          id="site-search"
          name="q"
          type="search"
          placeholder={placeholder}
          className="min-w-0 border-0 bg-transparent px-1 text-base"
        />
        <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-x-4 text-xs text-foreground">
            {tools.map(({ label, href, Icon }) => (
              <Link
                key={href}
                href={href}
                className="inline-flex min-h-11 items-center gap-1 hover:underline focus-visible:outline-2 focus-visible:outline-ring"
              >
                <Icon aria-hidden="true" className="size-4" />
                {label}
              </Link>
            ))}
          </div>
          <Button type="submit">{buttonLabel}</Button>
        </div>
      </div>
      <div className="mt-2 flex flex-wrap gap-x-3 text-xs text-muted-foreground">
        {suggestions.map((suggestion) => (
          <span key={suggestion}>{suggestion}</span>
        ))}
      </div>
    </Form>
  );
}
