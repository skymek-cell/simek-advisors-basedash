import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Services } from "../Services";

describe("Services", () => {
  it("renders three service titles", () => {
    render(<Services />);
    expect(screen.getByRole("heading", { name: "Strategy Audit" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Fractional CFO & FP&A" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Pricing & Growth Projects" })).toBeInTheDocument();
  });
  it("each card links to #book", () => {
    render(<Services />);
    const links = screen.getAllByRole("link", { name: /Talk about this/i });
    expect(links).toHaveLength(3);
    for (const link of links) expect(link).toHaveAttribute("href", "#book");
  });
});
