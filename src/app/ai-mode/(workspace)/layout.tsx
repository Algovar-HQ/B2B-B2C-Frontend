// coding-standard: maintained
import { CompactHeader } from "@/components/layout";

/** Full-screen tools: one header bar and the tool below it, without the footer. */
export default function AiModeLayout({ children }: LayoutProps<"/ai-mode">) {
  return (
    <div className="flex h-dvh flex-col">
      <CompactHeader active="/ai-mode" />
      <main className="flex min-h-0 flex-1 flex-col">{children}</main>
    </div>
  );
}
