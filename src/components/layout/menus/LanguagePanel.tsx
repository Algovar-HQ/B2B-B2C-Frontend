// coding-standard: maintained
import { Label, Paragraph, Select, Text, Title } from "@/components/ui";
import { siteData } from "@/lib/site";
import ThemeToggle from "../ThemeToggle";

/** Below the globe icon. One language and one currency for now, so the choices are shown but fixed. */
export default function LanguagePanel() {
  const { title, text } = siteData.menus.language;
  const fixed = [
    { id: "header-language", label: "Language", value: "English" },
    { id: "header-currency", label: "Currency", value: "USD - US dollar" },
  ];

  return (
    <div className="flex flex-col">
      <Title level={5} as="p">{title}</Title>
      <Paragraph className="mt-2 leading-4.5">{text}</Paragraph>
      {fixed.map(({ id, label, value }) => (
        <div key={id} className="mt-4 flex flex-col gap-2">
          <Label htmlFor={id}>{label}</Label>
          <Select id={id} disabled defaultValue={value} className="h-9.5">
            <option>{value}</option>
          </Select>
        </div>
      ))}
      <div className="mt-4 flex items-center justify-between gap-4 border-t border-border pt-4">
        <Text size="sm">Theme</Text>
        <ThemeToggle />
      </div>
    </div>
  );
}
