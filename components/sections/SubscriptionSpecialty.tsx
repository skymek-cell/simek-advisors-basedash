import { CredentialChip } from "@/components/ui/CredentialChip";
import { Eyebrow } from "@/components/ui/Eyebrow";

const chips = [
  "Principal Financial Analyst · Ultra/Mint Mobile (acq. T-Mobile)",
  "Fully-loaded cost model · Red Digital Cinema",
  "Pricing models · NASA JPL",
  "Python for Data Science · University of Chicago",
];

export function SubscriptionSpecialty() {
  return (
    <section className="bg-bg-card-elevated">
      <div className="container-page py-section">
        <div className="max-w-3xl">
          <Eyebrow>Specialty</Eyebrow>
          <h2 className="mt-4 text-display-md text-text-primary">Built inside subscription businesses.</h2>
          <p className="mt-6 text-body-md text-text-secondary leading-relaxed">
            Six years modeling pricing, retention, CLV, and unit economics inside Ultra/Mint Mobile — the prepaid wireless brand that scaled to a T-Mobile acquisition. The price-elasticity work behind a full rate-card redesign. The CLV framework used as a decision gate on every promotion. The geospatial market analysis that ranked the top 100 expansion locations.
          </p>
          <p className="mt-4 text-body-md text-text-secondary leading-relaxed">
            For subscription, SaaS, and recurring-revenue clients: fluency in ARR, NRR, churn, CAC payback, LTV, and the cohort math boards actually ask about.
          </p>
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          {chips.map((chip) => <CredentialChip key={chip}>{chip}</CredentialChip>)}
        </div>
      </div>
    </section>
  );
}
