import { describe, expect, it } from "vitest";

import { heroSceneScrollProgress } from "./heroSceneScrollProgress";

const heroTrack = { trackHeight: 800, prefersReducedMotion: false };

describe("heroSceneScrollProgress", () => {
  it("is 0 at the top and 1 when the hero bottom reaches the viewport top", () => {
    expect(heroSceneScrollProgress({ ...heroTrack, trackTop: 0 })).toBe(0);
    expect(heroSceneScrollProgress({ ...heroTrack, trackTop: -400 })).toBe(0.5);
    expect(heroSceneScrollProgress({ ...heroTrack, trackTop: -800 })).toBe(1);
  });

  it("clamps past either end of the track", () => {
    expect(heroSceneScrollProgress({ ...heroTrack, trackTop: 137 })).toBe(0);
    expect(heroSceneScrollProgress({ ...heroTrack, trackTop: -3000 })).toBe(1);
  });

  it("stays at 0 with reduced motion", () => {
    expect(heroSceneScrollProgress({ ...heroTrack, prefersReducedMotion: true, trackTop: -800 })).toBe(0);
  });
});
