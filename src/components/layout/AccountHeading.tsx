// coding-standard: maintained
import type { ReactNode } from "react";
import { Badge, Title } from "@/components/ui";

type AccountHeadingProps = {
  title: string;
  /** The page shows sample data. */
  sample?: boolean;
  /** Actions of the page, at the right. */
  children?: ReactNode;
};

/** Title row of a page in the customer area. */
export default function AccountHeading({ title, sample = false, children }: AccountHeadingProps) {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-3">
      <Title level={1}>{title}</Title>
      {sample && <Badge variant="outline">Sample data</Badge>}
      {children && <div className="ml-auto flex flex-wrap gap-3 print:hidden">{children}</div>}
    </div>
  );
}
