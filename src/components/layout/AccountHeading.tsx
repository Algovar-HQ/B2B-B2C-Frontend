// coding-standard: maintained
import type { ReactNode } from "react";
import { Title } from "@/components/ui";

type AccountHeadingProps = {
  title: string;
  /** Actions of the page, at the right. */
  children?: ReactNode;
};

/** Title row of a page in the customer area: 28px extra bold, as on the reference site. */
export default function AccountHeading({ title, children }: AccountHeadingProps) {
  return (
    <div className="mb-6 flex flex-wrap items-center gap-3">
      <Title level={1} className="leading-8 font-extrabold sm:leading-9">
        <span className="text-2xl sm:text-tab">{title}</span>
      </Title>
      {children && <div className="ml-auto flex flex-wrap gap-3 print:hidden">{children}</div>}
    </div>
  );
}
