import { ButtonSecondary } from "@/components/ui/ButtonSecondary";

export function SignatureGlowCard() {
  return (
    <section className="bg-bg-base">
      <div className="container-page py-section">
        <div
          className="relative rounded-xl p-12 md:p-16 border purple-glow-soft"
          style={{
            background: "linear-gradient(180deg, #2d2250 0%, rgba(109, 84, 159, 0.4) 50%, #050607 100%)",
            borderColor: "rgba(167, 124, 255, 0.3)",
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
