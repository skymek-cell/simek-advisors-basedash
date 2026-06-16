import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";

describe("test harness", () => {
  it("renders a basic element", () => {
    render(<h1>Smoke</h1>);
    expect(screen.getByRole("heading", { name: "Smoke" })).toBeInTheDocument();
  });
});
