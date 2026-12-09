// coding-standard: maintained
"use client";

import { LogOut } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Button, Paragraph } from "@/components/ui";
import { useSignOut } from "@/hooks/queries/use-auth";
import { accountNavigation } from "@/lib/navigation";
import { cn } from "@/lib/utils";

/** Side menu of the customer area. Wrap in `<Suspense>`: the path can be unknown while prerendering. */
export default function AccountNav() {
  const pathname = usePathname();
  const router = useRouter();
  const signOut = useSignOut();

  return (
    <nav aria-label="Account" className="flex flex-col gap-4">
      {accountNavigation.map(({ title, items }) => (
        <div key={title}>
          <Paragraph size="xs" tone="muted" strong className="px-3">{title}</Paragraph>
          <ul>
            {items.map(({ label, href }) => {
              const active = href === "/account" ? pathname === href : pathname.startsWith(href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex min-h-11 items-center rounded-control px-3 text-sm hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring",
                      active ? "bg-primary-subtle font-semibold text-primary-text" : "text-foreground",
                    )}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
      <div className="border-t border-border pt-4">
        <Button
          variant="ghost"
          isLoading={signOut.isPending}
          onClick={() => signOut.mutate(undefined, { onSuccess: () => router.push("/") })}
          className="w-full justify-start px-3 font-normal"
        >
          <LogOut aria-hidden="true" className="size-4" />
          Sign out
        </Button>
      </div>
    </nav>
  );
}
