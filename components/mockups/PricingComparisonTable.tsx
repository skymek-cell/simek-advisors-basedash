type Row = { plan: string; price: string; conversion: string; arr: string; optimal?: boolean };
const rows: Row[] = [
  { plan: "Plan A", price: "$79", conversion: "38%", arr: "$42K" },
  { plan: "Plan B", price: "$99", conversion: "42%", arr: "$54K" },
  { plan: "Plan C", price: "$129", conversion: "31%", arr: "$44K" },
  { plan: "Optimal", price: "$114", conversion: "45%", arr: "$68K", optimal: true },
];

export function PricingComparisonTable() {
  return (
    <table className="w-full text-body-sm" data-testid="pricing-comparison-table">
      <thead>
        <tr className="text-text-tertiary border-b border-border-neutral">
          <th className="py-2 text-left font-medium">Plan</th>
          <th className="py-2 text-right font-medium">Price</th>
          <th className="py-2 text-right font-medium">Conv.</th>
          <th className="py-2 text-right font-medium">ARR</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr
            key={r.plan}
            className={`border-b border-border-neutral/60 ${r.optimal ? "bg-purple-600/12" : ""}`}
            data-optimal={r.optimal ? "true" : undefined}
          >
            <td className={`py-2 ${r.optimal ? "text-purple-300 font-medium" : "text-text-secondary"}`}>{r.plan}</td>
            <td className="py-2 text-right text-text-primary">{r.price}</td>
            <td className="py-2 text-right text-text-secondary">{r.conversion}</td>
            <td className={`py-2 text-right ${r.optimal ? "text-green-500 font-medium" : "text-text-primary"}`}>{r.arr}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
