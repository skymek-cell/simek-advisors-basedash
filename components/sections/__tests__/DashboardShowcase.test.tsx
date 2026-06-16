import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { DashboardShowcase } from "../DashboardShowcase";

describe("DashboardShowcase", () => {
  it("renders all five insight callout headlines", () => {
    render(<DashboardShowcase />);
    expect(screen.getByText(/Plan B is underpriced/i)).toBeInTheDocument();
    expect(screen.getByText(/60% of churn happens days 30–90/i)).toBeInTheDocument();
    expect(screen.getByText(/Hire now: 9-month runway/i)).toBeInTheDocument();
    expect(screen.getByText(/Channel A pays back in 4 months/i)).toBeInTheDocument();
    expect(screen.getByText(/Two products carry the business/i)).toBeInTheDocument();
  });
  it("renders the illustrative-examples caption", () => {
    render(<DashboardShowcase />);
    expect(screen.getByText(/Illustrative examples/i)).toBeInTheDocument();
  });
});
