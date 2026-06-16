import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { ButtonSecondary } from "../ButtonSecondary";

describe("ButtonSecondary", () => {
  it("renders as a link when href is provided", () => {
    render(<ButtonSecondary href="#x">See insights</ButtonSecondary>);
    expect(screen.getByRole("link", { name: "See insights" })).toHaveAttribute("href", "#x");
  });
  it("renders as a button by default", () => {
    render(<ButtonSecondary>X</ButtonSecondary>);
    expect(screen.getByRole("button", { name: "X" })).toBeInTheDocument();
  });
});
