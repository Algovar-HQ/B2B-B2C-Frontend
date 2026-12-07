// coding-standard: maintained
import { ChevronDown } from "lucide-react";
import { HoverPanelClose } from "@/components/common";
import { Button, Label, Paragraph, Select, Text } from "@/components/ui";
import { siteData } from "@/lib/site";
import ThemeToggle from "../ThemeToggle";

/**
 * Below the globe icon, laid out as on the reference site: two selects with a line before their chevron, and Save, which
 * closes the panel. One language and one currency for now, so each select holds only that one.
 */
export default function LanguagePanel() {
  const { title, text, save } = siteData.menus.language;
  const fixed = [
    { id: "header-language", label: "Language", value: "English" },
    { id: "header-currency", label: "Currency", value: "USD - US dollar" },
  ];

  return (
    <div className="flex flex-col">
      <Text strong>{title}</Text>
      <Paragraph className="mt-2 leading-4.5">{text}</Paragraph>
      {fixed.map(({ id, label, value }) => (
        <div key={id} className="mt-4 flex flex-col gap-2">
          <Label htmlFor={id} className="text-sm leading-4.5 font-normal">{label}</Label>
          <span className="relative flex">
            <Select id={id} defaultValue={value} className="h-9.5 appearance-none rounded-none border-input pr-12 pl-2.5">
              <option>{value}</option>
            </Select>
            <span aria-hidden="true" className="pointer-events-none absolute inset-y-2 right-0 flex items-center border-l border-input px-2">
              <ChevronDown className="size-5 text-input" />
            </span>
          </span>
        </div>
      ))}
      <HoverPanelClose asChild>
        <Button variant="cta" size="md" className="mt-4 w-full">{save}</Button>
      </HoverPanelClose>
      <div className="mt-4 flex items-center justify-between gap-4 border-t border-border pt-4">
        <Text size="sm">Theme</Text>
        <ThemeToggle />
      </div>
    </div>
  );
}
