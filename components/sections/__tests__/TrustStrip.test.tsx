import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { TrustStrip } from "../TrustStrip";

describe("TrustStrip", () => {
  it("renders the credential anchors", () => {
    render(<TrustStrip />);
    expect(screen.getByText(/8\+ yrs strategic finance/i)).toBeInTheDocument();
    expect(screen.getByText(/Ultra\/Mint → T-Mobile/i)).toBeInTheDocument();
    expect(screen.getByText(/BBA Finance, Gonzaga/i)).toBeInTheDocument();
    expect(screen.getByText(/San Diego, CA/i)).toBeInTheDocument();
  });
});
