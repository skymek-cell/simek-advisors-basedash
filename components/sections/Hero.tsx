import { ButtonPrimary } from "@/components/ui/ButtonPrimary";
import { ButtonSecondary } from "@/components/ui/ButtonSecondary";

export function Hero() {
  return (
    <section id="top" className="bg-bg-base">
      <div className="container-page py-section">
        <h1 className="text-display-lg text-text-primary max-w-3xl">
          The finance partner who finds what your books don&apos;t show.
        </h1>
        <p className="mt-6 text-body-md text-text-secondary max-w-2xl">
          Fractional CFO, FP&amp;A, pricing, and forecasting for San Diego small businesses — built on 8+ years inside subscription companies, including the analysis behind Ultra/Mint Mobile&apos;s acquisition by T-Mobile.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <ButtonPrimary href="#book">Book a 30-min strategy call</ButtonPrimary>
          <ButtonSecondary href="#dashboards">See sample insights</ButtonSecondary>
        </div>

        <div className="mt-16 max-w-2xl">
          <div
            className="purple-glow animate-purple-pulse rounded-xl p-4 backdrop-blur-sm"
            style={{
              background: "linear-gradient(180deg, rgba(109, 84, 159, 0.66) 0%, rgba(86, 64, 142, 0.62) 50%, rgba(45, 34, 80, 0.7) 100%)",
            }}
          >
            <div className="text-caption uppercase tracking-[0.4px]" style={{ color: "rgba(239, 231, 255, 0.7)" }}>
              Ask your fractional CFO
            </div>
            <div className="mt-1.5 text-body-md text-text-primary">
              How do I extend our runway by 6 months?
            </div>
            <div
              className="mt-3 text-body-sm pt-3"
              style={{ color: "rgba(239, 231, 255, 0.85)", borderTop: "1px solid rgba(201, 178, 255, 0.25)" }}
            >
              Three levers, ranked by impact: <span className="text-text-primary">delay the Series-A bridge hire (+5 mo)</span>, raise prices 12% on Plan B (+2 mo), kill Channel B spend (+1 mo).
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
