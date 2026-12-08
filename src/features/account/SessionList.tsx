// coding-standard: maintained
import { Badge, Paragraph } from "@/components/ui";
import { deviceName } from "@/lib/deviceName";
import { formatDate } from "@/lib/formatDate";
import { getSessions } from "@/services/account";
import RemoveButton from "./RemoveButton";

/** Devices where the account is signed in, each with a way to sign it out. */
export default async function SessionList() {
  const sessions = await getSessions();

  return (
    <>
      <ul className="mb-4 divide-y divide-border">
        {sessions.map((session) => {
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
                <RemoveButton
                  kind="session"
                  id={session?.id ?? ""}
                  triggerLabel={
                    <>
                      Sign out <span className="sr-only">{device}</span>
                    </>
                  }
                  title="Sign out this device?"
                  description="It needs your password or a code to sign in again."
                  confirmLabel="Sign out"
                />
              )}
            </li>
          );
        })}
      </ul>
      <RemoveButton
        kind="allSessions"
        id="all"
        triggerLabel="Sign out everywhere"
        title="Sign out of every device?"
        description="This device too. Each one needs your password or a code to sign in again."
        confirmLabel="Sign out everywhere"
      />
    </>
  );
}
