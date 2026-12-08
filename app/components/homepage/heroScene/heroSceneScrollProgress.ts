export type HeroSceneScrollGeometry = Readonly<{
  trackTop: number;
  trackHeight: number;
  stageTop: number;
  stageHeight: number;
  prefersReducedMotion: boolean;
}>;

const minimumStickyTravelPixels = 40;

const clampToUnit = (value: number) => Math.min(1, Math.max(0, value));

export function heroSceneScrollProgress({ trackTop, trackHeight, stageTop, stageHeight, prefersReducedMotion }: HeroSceneScrollGeometry) {
  if (prefersReducedMotion) return 0;
  const stickyTravel = trackHeight - stageHeight;
  return clampToUnit(stickyTravel > minimumStickyTravelPixels ? (stageTop - trackTop) / stickyTravel : -trackTop / trackHeight);
}
