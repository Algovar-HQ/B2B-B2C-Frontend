// coding-standard: maintained
import { NotFoundMessage } from "@/components/common";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6">
      <NotFoundMessage
        title="Page not found"
        text="Check the address, or go back to the marketplace."
        href="/"
        linkLabel="Go to homepage"
      />
    </main>
  );
}
