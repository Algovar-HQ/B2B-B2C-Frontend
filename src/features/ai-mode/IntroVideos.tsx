// coding-standard: maintained
import Image from "next/image";
import { Carousel } from "@/components/common";
import { Paragraph, Title } from "@/components/ui";
import type { AiModeIntroData } from "@/types/aiMode";
import IntroHeading from "./IntroHeading";

/** AI Mode in action: one large slide per task, its picture with the text over a dark fade, and the dots below. */
export default function IntroVideos({ videos }: { videos: AiModeIntroData["videos"] }) {
  return (
    <section className="px-6 py-24">
      <IntroHeading title={videos.title} />
      <Carousel className="mx-auto mt-10 h-120 max-w-300 pb-10">
        {videos.items.map(({ title, text, label, image }) => (
          <div key={title} className="relative flex h-full flex-col justify-end overflow-hidden rounded-prompt bg-muted p-8 text-left text-primary-foreground">
            <Image src={image} alt="" fill sizes="1200px" className="object-contain p-12" />
            <span aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-backdrop-menu to-transparent" />
            <Title level={2} as="p" className="relative text-3xl font-bold text-primary-foreground">{title}</Title>
            <Paragraph className="relative mt-3 max-w-160 text-lg text-primary-foreground">{text}</Paragraph>
            <Paragraph size="xs" className="relative mt-3 text-primary-foreground/80">{label}</Paragraph>
          </div>
        ))}
      </Carousel>
    </section>
  );
}
