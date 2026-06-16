import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { TopNav } from "../TopNav";

describe("TopNav", () => {
  it("renders wordmark and CTA", () => {
    render(<TopNav />);
    expect(screen.getByText("Simek Advisors")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /book a call/i })).toBeInTheDocument();
  });
  it("links to #services, #about, #book", () => {
    render(<TopNav />);
    expect(screen.getByRole("link", { name: "Services" })).toHaveAttribute("href", "#services");
    expect(screen.getByRole("link", { name: "About" })).toHaveAttribute("href", "#about");
    expect(screen.getByRole("link", { name: /book a call/i })).toHaveAttribute("href", "#book");
  });
});
