import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });

export const metadata: Metadata = {
  title: "Simek Advisors — Strategic finance & fractional CFO for San Diego small businesses",
  description:
    "Fractional CFO, FP&A, pricing, and forecasting for San Diego small businesses. Eight years inside subscription companies, including the analysis behind Ultra/Mint Mobile's T-Mobile acquisition.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={geist.variable}>
      <body className="font-sans bg-bg-base text-text-primary antialiased">{children}</body>
    </html>
  );
}
