import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { PricingComparisonTable } from "../PricingComparisonTable";

describe("PricingComparisonTable", () => {
  it("renders 4 data rows", () => {
    const { container } = render(<PricingComparisonTable />);
    expect(container.querySelectorAll("tbody tr").length).toBe(4);
  });
  it("marks exactly one row as optimal", () => {
    const { container } = render(<PricingComparisonTable />);
    expect(container.querySelectorAll('tr[data-optimal="true"]').length).toBe(1);
  });
});
