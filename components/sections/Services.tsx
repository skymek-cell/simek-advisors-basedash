const services = [
  {
    title: "Strategy Audit",
    cadence: "4–6 weeks",
    promise: "A one-time deep read on your business's numbers.",
    deliverables: [
      "Pricing & unit-economics teardown",
      "Cash-flow forecast and runway model",
      "Cost structure & margin map",
      "Written findings + dashboards + prioritized recommendations",
    ],
    bestFor: "owners who want a strategic read on the numbers without committing to a retainer.",
  },
  {
    title: "Fractional CFO & FP&A",
    cadence: "Monthly",
    promise: "Your strategic finance partner — monthly.",
    deliverables: [
      "Forecasting, board/lender prep, pricing decisions",
      "Cash & working-capital management",
      "Monthly KPI dashboards + leadership review",
      "On-call for the big calls (hires, expansion, financing)",
    ],
    bestFor: "growing SMBs that need a finance brain without the cost of a full-time CFO.",
  },
  {
    title: "Pricing & Growth Projects",
    cadence: "Per project",
    promise: "Sharp finance work on a single, well-defined question.",
    deliverables: [
      "Pricing strategy & elasticity modeling",
      "New-market or location expansion analysis",
      "Business case for a new product, channel, or hire",
      "Churn, retention & customer-LTV analysis",
    ],
    bestFor: "businesses with a specific decision that deserves real analysis, not a gut call.",
  },
];

export function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="bg-bg-base">
      <h2 id="services-heading" className="sr-only">Services</h2>
      <div className="container-page py-section">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {services.map((s) => (
            <article key={s.title} className="bg-bg-card border border-border-neutral rounded-lg p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h3 className="text-title-md text-text-primary">{s.title}</h3>
                <span className="text-caption text-purple-300 uppercase tracking-[0.4px]">{s.cadence}</span>
              </div>
              <p className="text-body-md text-text-secondary">{s.promise}</p>
              <ul className="text-body-md text-text-secondary space-y-2 list-disc pl-5">
                {s.deliverables.map((d) => <li key={d}>{d}</li>)}
              </ul>
              <p className="text-body-md text-text-tertiary mt-auto">
                <span className="font-medium text-text-primary">Best for:</span> {s.bestFor}
              </p>
              <a href="#book" className="text-body-md text-purple-300 mt-2 hover:text-purple-100">Talk about this →</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
