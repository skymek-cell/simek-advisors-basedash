import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { FinalCTA } from "../FinalCTA";

describe("FinalCTA", () => {
  it("renders H2, sub, button, and email", () => {
    render(<FinalCTA />);
    expect(screen.getByRole("heading", { name: /find what your books don't show/i })).toBeInTheDocument();
    expect(screen.getByText(/30 minutes\. No pitch\./i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /book a 30-min strategy call/i })).toBeInTheDocument();
    expect(screen.getByText(/simekmatt@gmail.com/i)).toBeInTheDocument();
  });
});
