// coding-standard: maintained
import { Text } from "@/components/ui";

type AmountRowProps = {
  label: string;
  value: string;
};

/** Label on the left, amount on the right. Used in order summaries. */
export default function AmountRow({ label, value }: AmountRowProps) {
  return (
    <div className="flex justify-between gap-4 text-sm text-foreground">
      <span>{label}</span>
      <Text strong className="font-mono">{value}</Text>
    </div>
  );
}
