// coding-standard: maintained
"use client";

import { Panel } from "@/components/common";
import { Button, Paragraph } from "@/components/ui";
import { useTurnOnTwoStep } from "@/hooks/queries/use-account";
import TwoStepOffForm from "./TwoStepOffForm";
import TwoStepSetup from "./TwoStepSetup";

/** Two-step sign-in: set it up, see the backup codes once, or turn it off. */
export default function TwoStepPanel({ on }: { on: boolean }) {
  // Here, not in the setup: the backup codes stay after the profile says it is on.
  const turnOn = useTurnOnTwoStep();
  const backupCodes = turnOn.data?.backupCodes;

  return (
    <Panel title="Two-step sign-in">
      {backupCodes ? (
        <div className="flex flex-col items-start gap-4">
          <Paragraph>
            Save these backup codes somewhere safe. Each signs you in once when your phone is not at
            hand. They are not shown again.
          </Paragraph>
          <ul className="grid grid-cols-2 gap-x-8 gap-y-1 font-mono text-sm">
            {backupCodes.map((code) => (
              <li key={code}>{code}</li>
            ))}
          </ul>
          <Button variant="secondary" onClick={turnOn.reset}>
            I saved them
          </Button>
        </div>
      ) : on ? (
        <>
          <Paragraph tone="muted" className="mb-4">
            Signing in asks for a code from your authenticator app. To turn it off, enter a code and
            your password.
          </Paragraph>
          <TwoStepOffForm />
        </>
      ) : (
        <TwoStepSetup turnOn={turnOn} />
      )}
    </Panel>
  );
}
