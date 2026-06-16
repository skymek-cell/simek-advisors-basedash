import "@testing-library/jest-dom/vitest";
import { expect } from "vitest";
import { toHaveNoViolations } from "jest-axe";

// jest-axe v10's toHaveNoViolations export is the matcher function directly
expect.extend(toHaveNoViolations);
