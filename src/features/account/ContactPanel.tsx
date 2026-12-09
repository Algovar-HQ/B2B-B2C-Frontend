// coding-standard: maintained
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import type { ReactNode } from "react";
import { Panel } from "@/components/common";
import { Badge, Paragraph } from "@/components/ui";
import type { ContactKind } from "@/schemas/account.schema";
import ContactCodeForm from "./ContactCodeForm";

type ContactPanelProps = ContactKind & {
  title: string;
  /** Where it goes, such as "You sign in with …". */
  summary: ReactNode;
  verified: boolean;
  children?: ReactNode;
};

/** Email address or phone number of the account, whether it is verified, and a code form when not. */
export default function ContactPanel({
  title,
  contact,
  summary,
  verified,
  children,
}: ContactPanelProps) {
  return (
    <Panel title={title}>
      <div className="flex flex-col gap-6">
        <div className="flex flex-wrap items-center gap-2">
          <Paragraph>{summary}</Paragraph>
          {verified ? (
            <Badge>
              <CheckCircle2 aria-hidden="true" className="size-3" />
              Verified
            </Badge>
          ) : (
            <Badge variant="primary">
              <AlertTriangle aria-hidden="true" className="size-3" />
              Not verified
            </Badge>
          )}
        </div>
        {!verified && <ContactCodeForm contact={contact} />}
        {children}
      </div>
    </Panel>
  );
}
