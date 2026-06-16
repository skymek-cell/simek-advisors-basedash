import { DashboardTile } from "@/components/ui/DashboardTile";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PricingComparisonTable } from "@/components/mockups/PricingComparisonTable";
import { CohortRetentionTable } from "@/components/mockups/CohortRetentionTable";
import { RunwayKpiPair } from "@/components/mockups/RunwayKpiPair";
import { ChannelCacTable } from "@/components/mockups/ChannelCacTable";
import { MarginTreemapGrid } from "@/components/mockups/MarginTreemapGrid";

export function DashboardShowcase() {
  return (
    <section id="dashboards" className="bg-bg-base">
      <div className="container-page py-section">
        <div className="max-w-3xl">
          <Eyebrow>Dashboards & Insights</Eyebrow>
          <h2 className="mt-4 text-display-md text-text-primary">Numbers tell a story. I help you find it.</h2>
          <p className="mt-4 text-body-md text-text-secondary">
            A few examples of the outputs — and the kinds of findings — clients walk away with.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
          <DashboardTile
            className="lg:col-span-8 min-h-[480px]"
            label="Pricing elasticity model"
            headline="Plan B is underpriced by $42K/yr — and customers wouldn't notice."
            body={<PricingComparisonTable />}
          />
          <DashboardTile
            className="lg:col-span-4 min-h-[480px]"
            label="Cohort retention (SaaS)"
            headline="60% of churn happens days 30–90. The fix is onboarding, not features."
            body={<CohortRetentionTable />}
          />
          <DashboardTile
            className="lg:col-span-4 min-h-[280px]"
            label="Cash runway forecast"
            headline="Hire now: 9-month runway. Wait 90 days: 14."
            body={<RunwayKpiPair />}
          />
          <DashboardTile
            className="lg:col-span-4 min-h-[360px]"
            label="Channel unit economics"
            headline="Channel A pays back in 4 months. Channel B never does — kill it."
            body={<ChannelCacTable />}
          />
          <DashboardTile
            className="lg:col-span-4 min-h-[440px]"
            label="Margin map by product line"
            headline="Two products carry the business. Three subsidize the rest."
            body={<MarginTreemapGrid />}
          />
        </div>

        <p className="mt-12 text-center text-caption text-text-tertiary">
          Illustrative examples. Real engagements use your data.
        </p>
      </div>
    </section>
  );
}
