import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { GlowCard } from "../GlowCard";
import { DashboardTile } from "../DashboardTile";

describe("GlowCard", () => {
  it("renders children", () => {
    render(<GlowCard>Hello</GlowCard>);
    expect(screen.getByText("Hello")).toBeInTheDocument();
  });
  it("adds animate-purple-pulse class when pulse=true", () => {
    const { container } = render(<GlowCard pulse>Hi</GlowCard>);
    expect(container.firstChild).toHaveClass("animate-purple-pulse");
  });
  it("does NOT add animate-purple-pulse when pulse is omitted", () => {
    const { container } = render(<GlowCard>Hi</GlowCard>);
    expect(container.firstChild).not.toHaveClass("animate-purple-pulse");
  });
});

describe("DashboardTile", () => {
  it("renders body, headline, label", () => {
    render(
      <DashboardTile
        label="Pricing model"
        headline="Plan B is underpriced."
        body={<div data-testid="body">x</div>}
      />
    );
    expect(screen.getByTestId("body")).toBeInTheDocument();
    expect(screen.getByText("Plan B is underpriced.")).toBeInTheDocument();
    expect(screen.getByText("Pricing model")).toBeInTheDocument();
  });
});
