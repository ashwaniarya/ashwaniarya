import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const cssText = readFileSync(path.resolve(__dirname, "../globals.css"), "utf8");
const utilityNames = ["surface-card", "button-primary", "button-secondary", "button-icon"];

function readUtilityBlock(utilityName: string): string {
  const start = cssText.indexOf(`@utility ${utilityName} {`);
  if (start === -1) return "";
  let depth = 0;
  for (let index = cssText.indexOf("{", start); index < cssText.length; index++) {
    if (cssText[index] === "{") depth++;
    if (cssText[index] === "}" && --depth === 0) return cssText.slice(start, index + 1);
  }
  return "";
}

describe("component utilities in globals.css", () => {
  for (const utilityName of utilityNames) {
    it(`defines @utility ${utilityName} once, with a focus-visible ring`, () => {
      expect(cssText.split(`@utility ${utilityName} {`)).toHaveLength(2);
      expect(readUtilityBlock(utilityName)).toContain(":focus-visible");
    });
  }

  it("button-primary has its gradient stops and enabled-only hover", () => {
    const block = readUtilityBlock("button-primary");
    for (const expected of ["#2F6DF0", "#2563EB", "#0A43B8", "#C9D4E8", ":not(:disabled)"]) {
      expect(block).toContain(expected);
    }
  });

  it("button-primary disabled state recolours the border to match the pale fill", () => {
    const block = readUtilityBlock("button-primary");
    const disabledRule = block.slice(block.indexOf("&:disabled"));
    expect(disabledRule).toContain("border-color: #B4C2DC");
  });

  for (const utilityName of ["button-primary", "button-secondary", "button-icon"]) {
    it(`${utilityName} hover and active skip aria-disabled and disabled shares its look`, () => {
      const block = readUtilityBlock(utilityName);
      expect(block).toContain('&:hover:not(:disabled):not([aria-disabled="true"])');
      expect(block).toContain('&:active:not(:disabled):not([aria-disabled="true"])');
      expect(block).toContain('&:disabled,\n  &[aria-disabled="true"]');
    });
  }

  for (const utilityName of utilityNames) {
    it(`${utilityName} turns transitions off for reduced motion`, () => {
      const block = readUtilityBlock(utilityName);
      expect(block).toMatch(/@media \(prefers-reduced-motion: reduce\) \{\s*transition: none;/);
    });
  }

  it("surface-card is a padding-box/border-box gradient border without movement", () => {
    const block = readUtilityBlock("surface-card");
    for (const expected of ["padding-box", "border-box", "1.5px solid transparent"]) {
      expect(block).toContain(expected);
    }
    expect(block).not.toContain("translate");
  });
});
