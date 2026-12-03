// coding-standard: maintained
"use client";

import { ErrorMessage } from "@/components/common";

export default function RootError({ retry }: { retry: () => void }) {
  return (
    <main className="mx-auto w-full max-w-page flex-1 px-6 py-6">
      <ErrorMessage retry={retry} />
    </main>
  );
}
