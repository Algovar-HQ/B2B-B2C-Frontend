// coding-standard: maintained
import { Paragraph } from "@/components/ui";

/** Fallback for a `<Suspense>` without its own skeleton. */
export default function LoadingText({ children }: { children: string }) {
  return (
    <Paragraph tone="muted" role="status">
      {children}
    </Paragraph>
  );
}
