import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Hero } from "../Hero";

describe("Hero", () => {
  it("renders the H1 and both CTAs", () => {
    render(<Hero />);
    expect(screen.getByRole("heading", { level: 1, name: /finds what your books don't show/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /book a 30-min strategy call/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /see sample insights/i })).toBeInTheDocument();
  });
  it("renders the glow input prompt example", () => {
    render(<Hero />);
    expect(screen.getByText(/Ask your fractional CFO/i)).toBeInTheDocument();
    expect(screen.getByText(/How do I extend our runway by 6 months/i)).toBeInTheDocument();
  });
});
