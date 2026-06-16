import { ButtonPrimary } from "@/components/ui/ButtonPrimary";

export function TopNav() {
  return (
    <header
      className="sticky top-0 z-20 border-b border-border-neutral"
      style={{ backgroundColor: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)" }}
    >
      <nav className="container-page h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 text-title-md text-text-primary">
          <img src="/numari-mark.svg" alt="" className="w-7 h-7" aria-hidden />
          <span>Numari</span>
        </a>
        <div className="flex items-center gap-6">
          <a href="#services" className="text-body-md text-text-secondary hidden sm:inline">Services</a>
          <a href="#about" className="text-body-md text-text-secondary hidden sm:inline">About</a>
          <ButtonPrimary href="#book" className="!px-4 !py-2">Book a call</ButtonPrimary>
        </div>
      </nav>
    </header>
  );
}
