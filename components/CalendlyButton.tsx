"use client";

import { ButtonPrimary } from "@/components/ui/ButtonPrimary";

// PLACEHOLDER — replace with real Calendly URL after account is created.
const CALENDLY_URL = "https://calendly.com/simekmatt-strategy-call/30min";

declare global {
  interface Window {
    Calendly?: { initPopupWidget: (opts: { url: string }) => void };
  }
}

function loadCalendlyScript(): Promise<void> {
  return new Promise((resolve) => {
    if (typeof window === "undefined") return resolve();
    if (window.Calendly) return resolve();
    const existing = document.getElementById("calendly-widget-script");
    if (existing) {
      existing.addEventListener("load", () => resolve(), { once: true });
      return;
    }
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://assets.calendly.com/assets/external/widget.css";
    document.head.appendChild(link);
    const script = document.createElement("script");
    script.id = "calendly-widget-script";
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    script.onload = () => resolve();
    document.body.appendChild(script);
  });
}

export function CalendlyButton({ children }: { children: React.ReactNode }) {
  async function handleClick() {
    await loadCalendlyScript();
    window.Calendly?.initPopupWidget({ url: CALENDLY_URL });
  }
  return <ButtonPrimary onClick={handleClick}>{children}</ButtonPrimary>;
}
