const cohorts = ["Apr", "May", "Jun", "Jul", "Aug", "Sep"];
const weeks = ["W0", "W1", "W2", "W4", "W8", "W12"];
const data: number[][] = [
  [100, 84, 71, 58, 39, 31],
  [100, 86, 73, 60, 41, 33],
  [100, 88, 75, 62, 44, 36],
  [100, 87, 74, 61, 43, 35],
  [100, 89, 77, 65, 46, 38],
  [100, 91, 79, 68, 49, 41],
];

function cellBg(v: number): string {
  const alpha = 0.05 + (v / 100) * 0.5;
  return `rgba(200, 119, 46, ${alpha.toFixed(2)})`;
}

export function CohortRetentionTable() {
  return (
    <table className="w-full text-body-sm" data-testid="cohort-retention-table">
      <thead>
        <tr className="text-text-tertiary">
          <th className="py-2 text-left font-medium">Cohort</th>
          {weeks.map((w) => (
            <th key={w} className="py-2 text-right font-medium">{w}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {cohorts.map((c, i) => (
          <tr key={c}>
            <td className="py-1.5 text-text-secondary">{c}</td>
            {data[i].map((v, j) => {
              const isDropZone = (j === 4 || j === 5) && v < 45;
              return (
                <td key={j} className="p-0">
                  <div
                    style={{ backgroundColor: cellBg(v) }}
                    className="m-0.5 px-2 py-1 rounded-xs text-right text-text-primary relative"
                  >
                    {v}
                    {isDropZone && (
                      <span className="absolute top-0.5 right-0.5 w-1 h-1 rounded-full bg-clay-400" aria-hidden />
                    )}
                  </div>
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
