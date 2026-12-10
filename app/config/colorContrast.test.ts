import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { homepageServicesSectionPolicy } from "../constants/policy";

type RgbTriplet = [number, number, number];

function readRootColorTriplets(cssText: string): Map<string, RgbTriplet> {
  const rootBlock = /:root\s*\{([^}]*)\}/.exec(cssText)?.[1] ?? "";
  const triplets = new Map<string, RgbTriplet>();
  for (const match of rootBlock.matchAll(/--color-([\w-]+):\s*(\d+)\s+(\d+)\s+(\d+)\s*;/g)) {
    triplets.set(match[1], [Number(match[2]), Number(match[3]), Number(match[4])]);
  }
  return triplets;
}

function relativeLuminance([red, green, blue]: RgbTriplet): number {
  const [linearRed, linearGreen, linearBlue] = [red, green, blue].map((channel) => {
    const fraction = channel / 255;
    return fraction <= 0.03928 ? fraction / 12.92 : ((fraction + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * linearRed + 0.7152 * linearGreen + 0.0722 * linearBlue;
}

function contrastRatio(foreground: RgbTriplet, background: RgbTriplet): number {
  const [lighter, darker] = [relativeLuminance(foreground), relativeLuminance(background)].sort((a, b) => b - a);
  return (lighter + 0.05) / (darker + 0.05);
}

const colorTriplets = readRootColorTriplets(
  readFileSync(path.resolve(__dirname, "../globals.css"), "utf8"),
);
const backgroundTokenNames = ["background-page", "surface", "surface-elevated"];
const floorByForegroundToken: Array<[string, number]> = [
  ["text-primary", 7],
  ["text-secondary", 7],
  ["text-muted", 4.5],
  ["accent-primary", 4.5],
];

describe("palette contrast", () => {
  for (const [foregroundName, floor] of floorByForegroundToken) {
    for (const backgroundName of backgroundTokenNames) {
      it(`${foregroundName} on ${backgroundName} is at least ${floor}:1`, () => {
        const foreground = colorTriplets.get(foregroundName);
        const background = colorTriplets.get(backgroundName);
        expect(foreground, `--color-${foregroundName} missing`).toBeDefined();
        expect(background, `--color-${backgroundName} missing`).toBeDefined();
        const ratio = contrastRatio(foreground!, background!);
        expect(
          ratio,
          `${foregroundName} on ${backgroundName} is ${ratio.toFixed(2)}:1, floor ${floor}:1`,
        ).toBeGreaterThanOrEqual(floor);
      });
    }
  }

  it("form input border token is at least 3:1 on surface (WCAG 1.4.11)", () => {
    const borderToken = /border border-(\w+)/.exec(homepageServicesSectionPolicy.fieldInputClassName)?.[1] ?? "";
    const tokenName = borderToken.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
    const ratio = contrastRatio(colorTriplets.get(tokenName)!, colorTriplets.get("surface")!);
    expect(ratio, `${borderToken} on surface is ${ratio.toFixed(2)}:1`).toBeGreaterThanOrEqual(3);
  });

  it("reports a known failing pair below 4.5:1", () => {
    expect(contrastRatio([119, 119, 119], [255, 255, 255])).toBeLessThan(4.5);
  });

  const white: RgbTriplet = [255, 255, 255];
  const whiteTextOnButtonStops: Array<[string, RgbTriplet]> = [
    ["#2F6DF0", [47, 109, 240]],
    ["#0B4FD6", [11, 79, 214]],
    ["#2563EB", [37, 99, 235]],
    ["#0A47C7", [10, 71, 199]],
    ["#0A43B8", [10, 67, 184]],
  ];
  for (const [stopName, stop] of whiteTextOnButtonStops) {
    it(`white text on button stop ${stopName} is at least 4.5:1`, () => {
      expect(contrastRatio(white, stop)).toBeGreaterThanOrEqual(4.5);
    });
  }

  it("accent-primary on the accent chip tint is at least 4.5:1", () => {
    expect(contrastRatio([11, 79, 214], [231, 237, 251])).toBeGreaterThanOrEqual(4.5);
  });

  it("text-primary on the secondary button gradient end #EEF2F8 is at least 4.5:1", () => {
    expect(contrastRatio([11, 20, 38], [238, 242, 248])).toBeGreaterThanOrEqual(4.5);
  });

  it("rejected mockup hover stop #3D7AF5 stays below 4.5:1", () => {
    expect(contrastRatio(white, [61, 122, 245])).toBeLessThan(4.5);
  });
});
