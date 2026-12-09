// coding-standard: maintained
"use client";

import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui";
import { useSignOut } from "@/hooks/queries/use-auth";
import { cn } from "@/lib/utils";

/**
 * Ends the session, then opens the home page, or with `stay` keeps the page for the visitor. It still
 * gets there when the click closed the panel around it: the side menu closes on `data-sheet-close`.
 */
export default function SignOutButton({
  className,
  sheetClose,
  stay,
}: {
  className?: string;
  sheetClose?: boolean;
  stay?: boolean;
}) {
  const router = useRouter();
  const signOut = useSignOut();

  return (
    <Button
      variant="ghost"
      isLoading={signOut.isPending}
      onClick={() => signOut.mutateAsync().then(() => !stay && router.push("/"))}
      data-sheet-close={sheetClose || undefined}
      className={cn("justify-start font-normal", className)}
    >
      <LogOut aria-hidden="true" className="size-4" />
      Sign out
    </Button>
  );
}
