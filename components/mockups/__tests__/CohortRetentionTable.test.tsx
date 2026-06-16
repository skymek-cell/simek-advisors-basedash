import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { CohortRetentionTable } from "../CohortRetentionTable";

describe("CohortRetentionTable", () => {
  it("renders 6 cohort rows", () => {
    const { container } = render(<CohortRetentionTable />);
    expect(container.querySelectorAll("tbody tr").length).toBe(6);
  });
  it("renders 7 column headers (cohort label + 6 weeks)", () => {
    const { container } = render(<CohortRetentionTable />);
    expect(container.querySelectorAll("thead th").length).toBe(7);
  });
});
