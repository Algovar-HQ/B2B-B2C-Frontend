// coding-standard: maintained
"use client";

import { useRouter } from "next/navigation";
import { ConfirmDialog, ErrorMessage, LoadingText } from "@/components/common";
import { Badge, Paragraph } from "@/components/ui";
import { useRevokeSession, useSessions, useSignOutEverywhere } from "@/hooks/queries/use-account";
import { deviceName } from "@/lib/deviceName";
import { formatDate } from "@/lib/formatDate";
import { sanitize } from "@/lib/utils";

/** Devices where the account is signed in, each with a way to sign it out. */
export default function SessionList() {
  const router = useRouter();
  const { data, isPending, isError, refetch } = useSessions();
  const revoke = useRevokeSession();
  const signOutEverywhere = useSignOutEverywhere();

  if (isPending) return <LoadingText>Loading your devices</LoadingText>;
  if (isError) return <ErrorMessage retry={() => refetch()} />;

  return (
    <>
      <ul className="mb-4 divide-y divide-border">
        {sanitize(data, "array").map((session) => {
          const device = deviceName(session?.userAgent ?? "");
          return (
            <li
              key={session?.id}
              className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <Paragraph strong>{device}</Paragraph>
                  {session?.current && <Badge>This device</Badge>}
                </div>
                <Paragraph size="xs" tone="muted">
                  {session?.ipAddress}
                  {session?.lastUsedAt && ` · Last active ${formatDate(session.lastUsedAt)}`}
                </Paragraph>
              </div>
              {!session?.current && (
                <ConfirmDialog
                  triggerLabel={
                    <>
                      Sign out <span className="sr-only">{device}</span>
                    </>
                  }
                  title="Sign out this device?"
                  description="It needs your password or a code to sign in again."
                  confirmLabel="Sign out"
                  onConfirm={() => revoke.mutateAsync(session?.id ?? "")}
                />
              )}
            </li>
          );
        })}
      </ul>
      <ConfirmDialog
        triggerLabel="Sign out everywhere"
        title="Sign out of every device?"
        description="This device too. Each one needs your password or a code to sign in again."
        confirmLabel="Sign out everywhere"
        onConfirm={() => signOutEverywhere.mutateAsync().then(() => router.push("/sign-in"))}
      />
    </>
  );
}
