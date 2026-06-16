import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { RunwayKpiPair } from "../RunwayKpiPair";

describe("RunwayKpiPair", () => {
  it("renders both KPI numbers", () => {
    render(<RunwayKpiPair />);
    expect(screen.getByText("9 mo")).toBeInTheDocument();
    expect(screen.getByText("14 mo")).toBeInTheDocument();
  });
});
