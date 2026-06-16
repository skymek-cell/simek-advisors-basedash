import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Hero } from "../Hero";

describe("Hero", () => {
  it("renders the H1 (across both gradient spans) and both CTAs", () => {
    render(<Hero />);
    expect(screen.getByText(/The finance partner/i)).toBeInTheDocument();
    expect(screen.getByText(/finds what your books don't show/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /book a 30-min strategy call/i })).toHaveAttribute("href", "#book");
    expect(screen.getByRole("link", { name: /see sample insights/i })).toHaveAttribute("href", "#dashboards");
  });

  it("renders the availability badge", () => {
    render(<Hero />);
    expect(screen.getByText(/Now booking · San Diego/i)).toBeInTheDocument();
  });
});
