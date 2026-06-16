const items = [
  "8+ yrs strategic finance",
  "Principal Financial Analyst, Ultra/Mint → T-Mobile",
  "BBA Finance, Gonzaga",
  "San Diego, CA",
];

export function TrustStrip() {
  return (
    <section className="bg-bg-base border-y border-border-neutral">
      <div className="container-page py-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-body-md text-text-tertiary">
        {items.map((item, i) => (
          <span key={item} className="flex items-center gap-3">
            <span>{item}</span>
            {i < items.length - 1 && <span aria-hidden>·</span>}
          </span>
        ))}
      </div>
    </section>
  );
}
