import { StatusPill } from "@/components/ui/StatusPill";

export function RunwayKpiPair() {
  return (
    <div className="grid grid-cols-2 gap-3 h-full" data-testid="runway-kpi-pair">
      <div className="bg-bg-card-elevated border border-border-neutral rounded-md p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-caption text-text-tertiary uppercase tracking-[0.4px]">Hire now</span>
          <StatusPill variant="loss" live>tight</StatusPill>
        </div>
        <div>
          <div className="text-kpi text-clay-400">9 mo</div>
          <div className="text-body-sm text-text-tertiary mt-1">Cash $720K · Burn $80K/mo</div>
        </div>
      </div>
      <div className="bg-bg-card-elevated border border-border-neutral rounded-md p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-caption text-text-tertiary uppercase tracking-[0.4px]">Wait 90 days</span>
          <StatusPill variant="win">safe</StatusPill>
        </div>
        <div>
          <div className="text-kpi text-sage-500">14 mo</div>
          <div className="text-body-sm text-text-tertiary mt-1">Cash $720K · Burn $54K/mo</div>
        </div>
      </div>
    </div>
  );
}
