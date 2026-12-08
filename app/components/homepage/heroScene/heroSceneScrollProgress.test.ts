import { describe, expect, it } from "vitest";

import { heroSceneScrollProgress } from "./heroSceneScrollProgress";

const stickyTrack = { trackHeight: 1920, stageHeight: 646, prefersReducedMotion: false };
const stickyTravel = 1920 - 646;

describe("heroSceneScrollProgress", () => {
  it("measures progress along the sticky travel", () => {
    expect(heroSceneScrollProgress({ ...stickyTrack, trackTop: 137, stageTop: 137 })).toBe(0);
    expect(heroSceneScrollProgress({ ...stickyTrack, trackTop: -500, stageTop: -500 + stickyTravel / 2 })).toBe(0.5);
    expect(heroSceneScrollProgress({ ...stickyTrack, trackTop: -1200, stageTop: -1200 + stickyTravel })).toBe(1);
  });

  it("clamps past either end of the track", () => {
    expect(heroSceneScrollProgress({ ...stickyTrack, trackTop: 0, stageTop: -50 })).toBe(0);
    expect(heroSceneScrollProgress({ ...stickyTrack, trackTop: -3000, stageTop: -3000 + stickyTravel + 200 })).toBe(1);
  });

  it("falls back to how far the track has left the viewport when there is no sticky travel", () => {
    const shortTrack = { trackHeight: 800, stageHeight: 780, prefersReducedMotion: false };
    expect(heroSceneScrollProgress({ ...shortTrack, trackTop: 0, stageTop: 0 })).toBe(0);
    expect(heroSceneScrollProgress({ ...shortTrack, trackTop: -400, stageTop: -400 })).toBe(0.5);
    expect(heroSceneScrollProgress({ ...shortTrack, trackTop: -900, stageTop: -900 })).toBe(1);
  });

  it("stays at 0 with reduced motion", () => {
    expect(heroSceneScrollProgress({ ...stickyTrack, prefersReducedMotion: true, trackTop: -1200, stageTop: -1200 + stickyTravel })).toBe(0);
  });
});
