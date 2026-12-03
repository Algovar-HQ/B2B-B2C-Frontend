import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export type SearchBarProps = {
  placeholder: string;
  suggestions: string[];
  tools: string[];
  buttonLabel: string;
};

export default function SearchBar({
  placeholder,
  suggestions,
  tools,
  buttonLabel,
}: SearchBarProps) {
  return (
    <form action="/" role="search" className="mx-auto w-full max-w-3xl">
      <div className="rounded-xl border-2 border-primary bg-surface p-3 shadow-surface">
        <label htmlFor="site-search" className="sr-only">
          Search products
        </label>
        <input
          id="site-search"
          name="q"
          type="search"
          placeholder={placeholder}
          className="h-11 w-full min-w-0 bg-transparent px-1 text-base text-foreground placeholder:text-subtle focus-visible:outline-2 focus-visible:outline-ring"
        />
        <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-x-4 text-xs text-muted-foreground">
            {tools.map((tool) => (
              <span key={tool}>{tool}</span>
            ))}
          </div>
          <Button type="submit">
            <Search className="size-4" aria-hidden="true" />
            {buttonLabel}
          </Button>
        </div>
      </div>
      <div className="mt-2 flex flex-wrap gap-x-3 text-xs text-muted-foreground">
        {suggestions.map((suggestion) => (
          <span key={suggestion}>{suggestion}</span>
        ))}
      </div>
    </form>
  );
}
