import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { About } from "../About";

describe("About", () => {
  it("renders the H2, headshot, and first bio sentence", () => {
    render(<About />);
    expect(screen.getByRole("heading", { name: /Hi, I'm Matt/i })).toBeInTheDocument();
    expect(screen.getByAltText(/Matt Simek, founder of Simek Advisors/i)).toBeInTheDocument();
    expect(screen.getByText(/Eight years of strategic finance and analytics/i)).toBeInTheDocument();
  });
});
