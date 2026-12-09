import { describe, expect, it } from "vitest";
import {
  designSystemColorTokens,
  designSystemTypographyTokens,
} from "./designSystemConfiguration";

describe("design system configuration", () => {
  it("lists exactly the 9 color tokens", () => {
    expect(designSystemColorTokens.map((token) => token.tailwindClass)).toEqual([
      "bg-backgroundPage",
      "bg-textPrimary",
      "bg-textSecondary",
      "bg-textMuted",
      "bg-accentPrimary",
      "bg-accentSecondary",
      "bg-borderDefault",
      "bg-surfaceElevated",
      "bg-surface",
    ]);
  });

  it("lists exactly the 6 scale steps using text-* classes", () => {
    expect(
      designSystemTypographyTokens.map((token) => token.tailwindClass.split(" ")[0]),
    ).toEqual(["text-h1", "text-h2", "text-h3", "text-body", "text-small", "text-caption"]);
  });

  it("carries no raw size or leading classes", () => {
    for (const token of designSystemTypographyTokens) {
      expect(token.tailwindClass).not.toMatch(/text-(xs|sm|base|lg|xl|\dxl)\b|leading-/);
    }
  });
});
