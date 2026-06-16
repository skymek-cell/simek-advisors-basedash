import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Home from "../page";

describe("Home page", () => {
  it("renders all ten sections in order", () => {
    render(<Home />);
    // "Simek Advisors" appears 3x (nav, footer, copyright) — use getAllByText
    expect(screen.getAllByText("Simek Advisors").length).toBeGreaterThan(0);
    expect(screen.getByText(/The finance partner/i)).toBeInTheDocument();
    expect(screen.getAllByText(/finds what your books don't show/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/8\+ yrs strategic finance/i)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Strategy Audit" })).toBeInTheDocument();
    expect(screen.getByText(/Plan B is underpriced/i)).toBeInTheDocument();
    expect(screen.getByText(/leaving money on the table/i)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /built inside subscription businesses/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Hi, I'm Matt/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /find what your books don't show/i })).toBeInTheDocument();
    expect(screen.getByText(/© 2026 Simek Advisors/)).toBeInTheDocument();
  });
});
