import { CalendlyButton } from "@/components/CalendlyButton";

export function FinalCTA() {
  return (
    <section id="book" className="bg-bg-base">
      <div className="container-page py-section">
        <div className="relative rounded-xl p-12 md:p-16 bg-bg-card purple-glow animate-purple-pulse">
          <h2 className="text-display-md text-text-primary max-w-3xl">
            Ready to find what your books don&apos;t show?
          </h2>
          <p className="mt-6 text-body-md text-text-secondary max-w-2xl leading-relaxed">
            30 minutes. No pitch. We&apos;ll talk about your business, your numbers, and where it would be most useful to dig in first.
          </p>
          <div className="mt-8">
            <CalendlyButton>Book a 30-min strategy call</CalendlyButton>
          </div>
          <p className="mt-6 text-caption text-text-tertiary uppercase tracking-[0.4px]">
            Or email: simekmatt@gmail.com
          </p>
        </div>
      </div>
    </section>
  );
}
