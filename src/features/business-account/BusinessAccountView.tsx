// coding-standard: maintained
import Image from "next/image";
import { ChatButton } from "@/components/supplier";
import { Alert, Paragraph, Title } from "@/components/ui";
import { getMarkets } from "@/services/markets";
import BusinessApplication from "./BusinessApplication";

/** Picture on the left from `lg`, the application on the right. */
export default async function BusinessAccountView() {
  return (
    <div className="grid flex-1 lg:grid-cols-[2fr_3fr]">
      <aside aria-label="About business accounts" className="hidden lg:block">
        {/* The space below keeps the card visible while the header is still on the screen. */}
        <div className="sticky top-0 flex h-dvh items-end p-8 pb-24">
          <Image
            src="/business-account.svg"
            alt=""
            width={600}
            height={900}
            className="absolute inset-0 size-full object-cover"
          />
          <div className="relative rounded-surface bg-surface p-5 shadow-overlay">
            <Title level={2} as="p">One account for your company</Title>
            <Paragraph tone="muted" className="mt-1">
              Approved companies get wholesale prices, quotes from suppliers and orders with their
              own reference.
            </Paragraph>
          </div>
        </div>
      </aside>

      <div className="mx-auto flex w-full max-w-lg flex-col gap-6 px-6 py-8 lg:py-12">
        <BusinessApplication markets={await getMarkets()} />
        <Alert title="Applications cannot be sent yet">
          You can fill in the form. Nothing is saved.
        </Alert>
        <div className="flex flex-col items-start gap-4 border-t border-border pt-6">
          <Title level={3} as="h2">Questions? Talk to us.</Title>
          <ChatButton name="our team" />
        </div>
      </div>
    </div>
  );
}
