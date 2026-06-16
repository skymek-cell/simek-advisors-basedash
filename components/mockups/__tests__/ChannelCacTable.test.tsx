import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { ChannelCacTable } from "../ChannelCacTable";

describe("ChannelCacTable", () => {
  it("renders 4 channel rows", () => {
    const { container } = render(<ChannelCacTable />);
    expect(container.querySelectorAll("tbody tr").length).toBe(4);
  });
});
