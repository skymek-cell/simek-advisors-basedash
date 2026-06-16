type Box = { label: string; revenue: string; margin: string; tone: "high" | "mid" | "loss"; col: number; row: number };
const boxes: Box[] = [
  { label: "Product A", revenue: "$1.2M", margin: "62%", tone: "high", col: 6, row: 2 },
  { label: "Product B", revenue: "$840K", margin: "58%", tone: "high", col: 6, row: 2 },
  { label: "C", revenue: "$180K", margin: "31%", tone: "mid", col: 3, row: 1 },
  { label: "D", revenue: "$140K", margin: "-4%", tone: "loss", col: 3, row: 1 },
  { label: "Product E", revenue: "$210K", margin: "-12%", tone: "loss", col: 12, row: 1 },
];

const toneClasses: Record<Box["tone"], string> = {
  high: "bg-purple-600/40 border-purple-500/60 text-purple-100",
  mid: "bg-bg-card-elevated border-border-neutral-strong text-text-secondary",
  loss: "bg-red-400/15 border-red-400/40 text-red-400",
};

export function MarginTreemapGrid() {
  return (
    <div className="grid grid-cols-12 grid-rows-3 gap-2 h-full" data-testid="margin-treemap-grid">
      {boxes.map((b) => (
        <div
          key={b.label}
          className={`rounded-md border p-3 flex flex-col justify-between ${toneClasses[b.tone]}`}
          style={{ gridColumn: `span ${b.col}`, gridRow: `span ${b.row}` }}
          data-box="true"
        >
          <div className="flex items-center justify-between">
            <span className="text-label-md font-medium">{b.label}</span>
            <span className="text-body-sm">{b.margin}</span>
          </div>
          <span className="text-body-sm opacity-80">{b.revenue}</span>
        </div>
      ))}
    </div>
  );
}
