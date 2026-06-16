import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import userEvent from "@testing-library/user-event";
import { ButtonPrimary } from "../ButtonPrimary";

describe("ButtonPrimary", () => {
  it("renders children", () => {
    render(<ButtonPrimary>Book a call</ButtonPrimary>);
    expect(screen.getByRole("button", { name: "Book a call" })).toBeInTheDocument();
  });
  it("calls onClick when pressed", async () => {
    const onClick = vi.fn();
    render(<ButtonPrimary onClick={onClick}>Book</ButtonPrimary>);
    await userEvent.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledOnce();
  });
  it("renders as an anchor when href is provided", () => {
    render(<ButtonPrimary href="#book">Book</ButtonPrimary>);
    expect(screen.getByRole("link", { name: "Book" })).toHaveAttribute("href", "#book");
  });
});
