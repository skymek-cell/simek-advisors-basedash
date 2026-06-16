import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { SignatureGlowCard } from "../SignatureGlowCard";

describe("SignatureGlowCard", () => {
  it("renders the headline and CTA", () => {
    render(<SignatureGlowCard />);
    expect(screen.getByText(/leaving money on the table/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /book a strategy call/i })).toHaveAttribute("href", "#book");
  });
});
