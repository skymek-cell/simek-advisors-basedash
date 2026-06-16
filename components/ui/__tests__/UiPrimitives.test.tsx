import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Eyebrow } from "../Eyebrow";
import { CredentialChip } from "../CredentialChip";
import { StatusPill } from "../StatusPill";

describe("Eyebrow", () => {
  it("uppercases string children", () => {
    render(<Eyebrow>About</Eyebrow>);
    expect(screen.getByText("ABOUT")).toBeInTheDocument();
  });
});

describe("CredentialChip", () => {
  it("renders label", () => {
    render(<CredentialChip>Principal Analyst</CredentialChip>);
    expect(screen.getByText(/Principal Analyst/)).toBeInTheDocument();
  });
});

describe("StatusPill", () => {
  it("renders children", () => {
    render(<StatusPill variant="win">scale</StatusPill>);
    expect(screen.getByText("scale")).toBeInTheDocument();
  });
  it("renders live dot when live=true", () => {
    const { container } = render(<StatusPill variant="loss" live>tight</StatusPill>);
    expect(container.querySelector(".animate-live-pulse")).not.toBeNull();
  });
});
