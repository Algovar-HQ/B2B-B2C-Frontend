// coding-standard: maintained
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/common";
import { Paragraph, Title } from "@/components/ui";
import { getHelpTopic } from "@/services/help";

/** One help topic: its title, a short introduction and its sections. */
export default async function HelpTopic({ params }: { params: Promise<{ topic: string }> }) {
  const { topic: slug } = await params;
  const topic = await getHelpTopic(slug);
  if (!topic) notFound();

  return (
    <article className="max-w-prose">
      <Breadcrumb items={[{ label: "Help Center", href: "/help/buyer-help-center" }, { label: topic.title }]} />
      <Title level={1}>{topic.title}</Title>
      <Paragraph tone="muted" className="mt-2">{topic.intro}</Paragraph>
      {topic.sections.map((section) => (
        <section key={section.title} className="mt-6">
          <Title level={3} as="h2">{section.title}</Title>
          <Paragraph className="mt-2">{section.text}</Paragraph>
        </section>
      ))}
    </article>
  );
}
