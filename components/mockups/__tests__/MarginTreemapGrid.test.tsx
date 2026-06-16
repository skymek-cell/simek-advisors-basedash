import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { MarginTreemapGrid } from "../MarginTreemapGrid";

describe("MarginTreemapGrid", () => {
  it("renders 5 product boxes", () => {
    const { container } = render(<MarginTreemapGrid />);
    expect(container.querySelectorAll('[data-box="true"]').length).toBe(5);
  });
});
