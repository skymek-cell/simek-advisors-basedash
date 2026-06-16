import { TopNav } from "@/components/nav/TopNav";
import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { Services } from "@/components/sections/Services";
import { DashboardShowcase } from "@/components/sections/DashboardShowcase";
import { SignatureGlowCard } from "@/components/sections/SignatureGlowCard";
import { SubscriptionSpecialty } from "@/components/sections/SubscriptionSpecialty";
import { About } from "@/components/sections/About";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-bg-card focus:p-3 focus:text-text-primary focus:rounded-md"
      >
        Skip to content
      </a>
      <TopNav />
      <main>
        <Hero />
        <TrustStrip />
        <Services />
        <DashboardShowcase />
        <SignatureGlowCard />
        <SubscriptionSpecialty />
        <About />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
