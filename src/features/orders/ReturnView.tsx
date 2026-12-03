// coding-standard: maintained
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/common";
import { AccountHeading } from "@/components/layout";
import { Alert, Paragraph } from "@/components/ui";
import { getOrder } from "@/services/orders";
import ReturnForm from "./ReturnForm";

type ReturnViewProps = Pick<PageProps<"/account/orders/[id]/return">, "params">;

export default async function ReturnView({ params }: ReturnViewProps) {
  const order = await getOrder((await params).id);
  if (!order) notFound();
  const { id, lines, returnable } = order;

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Orders", href: "/account/orders" },
          { label: id, href: `/account/orders/${id}` },
          { label: "Return or refund" },
        ]}
      />
      <AccountHeading sample title="Return or refund" />
      {returnable ? (
        <>
          <Paragraph tone="muted" className="mb-6 max-w-prose">
            Your request is checked first. You then get a case number, instructions and the return
            address. Do not send anything before that.
          </Paragraph>
          <ReturnForm
            orderId={id}
            lines={lines.map(({ slug, title, quantity }) => ({ slug, title, quantity }))}
          />
        </>
      ) : (
        <Alert title="This order cannot be returned">
          It was not delivered, or its return period is over. Ask the supplier if something is wrong.
        </Alert>
      )}
    </>
  );
}
