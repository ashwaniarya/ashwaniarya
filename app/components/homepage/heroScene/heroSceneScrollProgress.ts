export type HeroSceneScrollGeometry = Readonly<{
  trackTop: number;
  trackHeight: number;
  prefersReducedMotion: boolean;
}>;

export function heroSceneScrollProgress({ trackTop, trackHeight, prefersReducedMotion }: HeroSceneScrollGeometry) {
  if (prefersReducedMotion) return 0;
  return Math.min(1, Math.max(0, -trackTop / trackHeight));
}
