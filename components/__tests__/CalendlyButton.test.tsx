import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import userEvent from "@testing-library/user-event";
import { CalendlyButton } from "../CalendlyButton";

declare global {
  interface Window {
    Calendly?: { initPopupWidget: (opts: { url: string }) => void };
  }
}

describe("CalendlyButton", () => {
  beforeEach(() => {
    window.Calendly = { initPopupWidget: vi.fn() };
  });

  it("renders children", () => {
    render(<CalendlyButton>Book a call</CalendlyButton>);
    expect(screen.getByRole("button", { name: "Book a call" })).toBeInTheDocument();
  });

  it("calls Calendly.initPopupWidget when clicked", async () => {
    render(<CalendlyButton>Book</CalendlyButton>);
    await userEvent.click(screen.getByRole("button"));
    expect(window.Calendly?.initPopupWidget).toHaveBeenCalledWith({
      url: expect.stringContaining("calendly.com"),
    });
  });
});
