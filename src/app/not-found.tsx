import Link from "next/link";
import { Button } from "@/components/ui";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-6 text-center">
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <p className="text-sm text-muted-foreground">
        Check the address, or go back to the marketplace.
      </p>
      <Button asChild>
        <Link href="/">Go to homepage</Link>
      </Button>
    </main>
  );
}
