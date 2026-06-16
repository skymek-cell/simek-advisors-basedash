import { StatusPill } from "@/components/ui/StatusPill";

const rows = [
  { channel: "Channel A", cac: "$420", ltv: "$3.2K", payback: "4 mo", variant: "win" as const },
  { channel: "Channel B", cac: "$1.8K", ltv: "$1.4K", payback: "∞", variant: "loss" as const },
  { channel: "Channel C", cac: "$760", ltv: "$2.6K", payback: "7 mo", variant: "warn" as const },
  { channel: "Channel D", cac: "$910", ltv: "$2.4K", payback: "9 mo", variant: "warn" as const },
];

const paybackColor: Record<typeof rows[number]["variant"], string> = {
  win: "text-sage-500",
  loss: "text-clay-400",
  warn: "text-text-primary",
};

const statusLabel: Record<typeof rows[number]["variant"], string> = {
  win: "scale",
  loss: "kill",
  warn: "hold",
};

export function ChannelCacTable() {
  return (
    <table className="w-full text-body-sm" data-testid="channel-cac-table">
      <thead>
        <tr className="text-text-tertiary border-b border-border-neutral">
          <th className="py-2 text-left font-medium">Channel</th>
          <th className="py-2 text-right font-medium">CAC</th>
          <th className="py-2 text-right font-medium">LTV</th>
          <th className="py-2 text-right font-medium">Payback</th>
          <th className="py-2 text-right font-medium">Status</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.channel} className="border-b border-border-neutral/60">
            <td className="py-2 text-text-secondary">{r.channel}</td>
            <td className="py-2 text-right text-text-primary">{r.cac}</td>
            <td className="py-2 text-right text-text-primary">{r.ltv}</td>
            <td className={`py-2 text-right font-medium ${paybackColor[r.variant]}`}>{r.payback}</td>
            <td className="py-2 text-right"><StatusPill variant={r.variant}>{statusLabel[r.variant]}</StatusPill></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
