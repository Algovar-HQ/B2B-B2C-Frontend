// coding-standard: maintained
import { Title } from "@/components/ui";

/** 28px title of a section of the worldwide page. */
export default function SectionTitle({ id, children }: { id: string; children?: string }) {
  return (
    <Title level={2} id={id}>
      {/* `text-tab` sits on its own span: `cn` would drop it next to a text color. */}
      <span className="text-tab">{children}</span>
    </Title>
  );
}
