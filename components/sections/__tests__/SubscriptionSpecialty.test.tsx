import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { SubscriptionSpecialty } from "../SubscriptionSpecialty";

describe("SubscriptionSpecialty", () => {
  it("renders headline and 4 credential chips", () => {
    render(<SubscriptionSpecialty />);
    expect(screen.getByRole("heading", { name: /built inside subscription businesses/i })).toBeInTheDocument();
    expect(screen.getByText(/Principal Financial Analyst/i)).toBeInTheDocument();
    expect(screen.getByText(/Red Digital Cinema/i)).toBeInTheDocument();
    expect(screen.getByText(/NASA JPL/i)).toBeInTheDocument();
    expect(screen.getByText(/University of Chicago/i)).toBeInTheDocument();
  });
});
