// coding-standard: maintained
type AmountRowProps = {
  label: string;
  value: string;
};

/** Label on the left, amount on the right. Used in order summaries. */
export default function AmountRow({ label, value }: AmountRowProps) {
  return (
    <div className="flex justify-between gap-4 text-sm text-foreground">
      <span>{label}</span>
      <span className="font-mono font-semibold">{value}</span>
    </div>
  );
}
