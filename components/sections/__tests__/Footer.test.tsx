import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Footer } from "../Footer";

describe("Footer", () => {
  it("renders wordmark, contact, and copyright", () => {
    render(<Footer />);
    expect(screen.getByText("Simek Advisors")).toBeInTheDocument();
    expect(screen.getByText(/simekmatt@gmail.com/i)).toBeInTheDocument();
    expect(screen.getByText(/\(714\) 457-5023/)).toBeInTheDocument();
    expect(screen.getByText(/© 2026 Simek Advisors/)).toBeInTheDocument();
  });
});
