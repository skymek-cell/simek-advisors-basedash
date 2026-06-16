import Image from "next/image";
import { Eyebrow } from "@/components/ui/Eyebrow";

export function About() {
  return (
    <section id="about" className="bg-bg-base">
      <div className="container-page py-section">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-4">
            <div className="rounded-lg overflow-hidden border border-border-neutral max-w-[320px]">
              <Image
                src="/headshot.jpg"
                alt="Matt Simek, founder of Simek Advisors"
                width={320}
                height={320}
                className="w-full h-auto"
                priority={false}
              />
            </div>
          </div>
          <div className="md:col-span-8">
            <Eyebrow>About</Eyebrow>
            <h2 className="mt-4 text-display-md text-text-primary">Hi, I&apos;m Matt.</h2>
            <p className="mt-6 text-body-md text-text-secondary leading-relaxed">
              Eight years of strategic finance and analytics — most recently as Principal Financial Analyst at Ultra/Mint Mobile, where I built the price-elasticity models, CLV frameworks, and unit-economics analysis behind the brand&apos;s growth — and contributed to the analytical work surrounding its acquisition by T-Mobile.
            </p>
            <p className="mt-4 text-body-md text-text-secondary leading-relaxed">
              Now I bring that same playbook to San Diego small businesses and subscription companies — sharp pricing, real forecasts, and dashboards that surface the finding, not just the number.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
