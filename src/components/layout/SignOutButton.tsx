// coding-standard: maintained
"use client";

import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui";
import { useSignOut } from "@/hooks/queries/use-auth";

/** Ends the session of this browser, then opens the home page. `className` places it. */
export default function SignOutButton({ className }: { className?: string }) {
  const router = useRouter();
  const signOut = useSignOut();

  return (
    <Button
      variant="ghost"
      isLoading={signOut.isPending}
      onClick={() => signOut.mutate(undefined, { onSuccess: () => router.push("/") })}
      className={className}
    >
      <LogOut aria-hidden="true" className="size-4" />
      Sign out
    </Button>
  );
}
