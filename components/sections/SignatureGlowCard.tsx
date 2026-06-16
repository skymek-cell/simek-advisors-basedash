import { ButtonSecondary } from "@/components/ui/ButtonSecondary";

export function SignatureGlowCard() {
  return (
    <section className="bg-bg-base">
      <div className="container-page py-section">
        <div
          className="relative rounded-xl p-12 md:p-16 border amber-glow-soft"
          style={{
            background: "linear-gradient(180deg, #144840 0%, rgba(200, 119, 46, 0.18) 50%, #0a2622 100%)",
            borderColor: "rgba(219, 160, 112, 0.3)",
          }}
        >
          <h2 className="text-display-md text-text-primary max-w-3xl">
            Most small businesses are leaving money on the table — and they can&apos;t see where.
          </h2>
          <p className="mt-6 text-body-md text-text-secondary max-w-2xl leading-relaxed">
            I find it. Pricing. Margins. Channel mix. Forecast assumptions. The things your monthly P&amp;L can&apos;t tell you, because the answers aren&apos;t in the books — they&apos;re in the patterns.
          </p>
          <div className="mt-8">
            <ButtonSecondary href="#book">Book a strategy call →</ButtonSecondary>
          </div>
        </div>
      </div>
    </section>
  );
}
