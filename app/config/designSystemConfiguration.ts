export type ColorToken = Readonly<{
  name: string;
  variable: string;
  tailwindClass: string;
}>;

export type TypographyToken = Readonly<{
  name: string;
  tailwindClass: string;
  sampleText: string;
}>;

export type SpacingToken = Readonly<{
  name: string;
  value: string;
  tailwindClass: string;
}>;

export type RadiusToken = Readonly<{
  name: string;
  variable: string;
  tailwindClass: string;
}>;

export type ShadowToken = Readonly<{
  name: string;
  variable: string;
  tailwindClass: string;
}>;

export const designSystemColorTokens: ReadonlyArray<ColorToken> = [
  { name: "Background Page", variable: "--color-background-page", tailwindClass: "bg-backgroundPage" },
  { name: "Text Primary", variable: "--color-text-primary", tailwindClass: "bg-textPrimary" },
  { name: "Text Secondary", variable: "--color-text-secondary", tailwindClass: "bg-textSecondary" },
  { name: "Text Muted", variable: "--color-text-muted", tailwindClass: "bg-textMuted" },
  { name: "Accent Primary", variable: "--color-accent-primary", tailwindClass: "bg-accentPrimary" },
  { name: "Accent Secondary", variable: "--color-accent-secondary", tailwindClass: "bg-accentSecondary" },
  { name: "Border Default", variable: "--color-border-default", tailwindClass: "bg-borderDefault" },
  { name: "Surface Elevated", variable: "--color-surface-elevated", tailwindClass: "bg-surfaceElevated" },
  { name: "Surface", variable: "--color-surface", tailwindClass: "bg-surface" },
] as const;

export const designSystemTypographyTokens: ReadonlyArray<TypographyToken> = [
  { name: "Heading 1", tailwindClass: "text-h1 font-semibold tracking-[-0.02em]", sampleText: "Heading 1" },
  { name: "Heading 2", tailwindClass: "text-h2 font-semibold tracking-[-0.01em]", sampleText: "Heading 2" },
  { name: "Heading 3", tailwindClass: "text-h3 font-semibold", sampleText: "Heading 3" },
  { name: "Body", tailwindClass: "text-body", sampleText: "Body text" },
  { name: "Small", tailwindClass: "text-small", sampleText: "Small text" },
  { name: "Caption", tailwindClass: "text-caption text-textSecondary", sampleText: "Caption text" },
] as const;

export const designSystemSpacingTokens: ReadonlyArray<SpacingToken> = [
  { name: "4", value: "0.25rem", tailwindClass: "w-4 h-4" },
  { name: "8", value: "0.5rem", tailwindClass: "w-8 h-8" },
  { name: "12", value: "0.75rem", tailwindClass: "w-12 h-12" },
  { name: "16", value: "1rem", tailwindClass: "w-16 h-16" },
  { name: "24", value: "1.5rem", tailwindClass: "w-24 h-24" },
  { name: "32", value: "2rem", tailwindClass: "w-32 h-32" },
  { name: "48", value: "3rem", tailwindClass: "w-48 h-48" },
  { name: "64", value: "4rem", tailwindClass: "w-64 h-64" },
  { name: "96", value: "6rem", tailwindClass: "w-96 h-96" },
] as const;

export const designSystemRadiusTokens: ReadonlyArray<RadiusToken> = [
  { name: "Small", variable: "--radius-sm", tailwindClass: "rounded-sm" },
  { name: "Medium", variable: "--radius-md", tailwindClass: "rounded-md" },
  { name: "Large", variable: "--radius-lg", tailwindClass: "rounded-lg" },
  { name: "Full", variable: "--radius-full", tailwindClass: "rounded-full" },
  { name: "Chip", variable: "--radius-chip", tailwindClass: "rounded-chip" },
  { name: "Control", variable: "--radius-control", tailwindClass: "rounded-control" },
  { name: "Card", variable: "--radius-card", tailwindClass: "rounded-card" },
  { name: "Shell", variable: "--radius-shell", tailwindClass: "rounded-shell" },
] as const;

export const designSystemShadowTokens: ReadonlyArray<ShadowToken> = [
  { name: "Small", variable: "--shadow-sm", tailwindClass: "shadow-sm" },
  { name: "Medium", variable: "--shadow-md", tailwindClass: "shadow-md" },
  { name: "Large", variable: "--shadow-lg", tailwindClass: "shadow-lg" },
  {
    name: "Case study elevated",
    variable: "--shadow-case-study-elevated",
    tailwindClass: "shadow-caseStudyElevated",
  },
] as const;

export const designSystemTokens = {
  colors: designSystemColorTokens,
  typography: designSystemTypographyTokens,
  spacing: designSystemSpacingTokens,
  radius: designSystemRadiusTokens,
  shadows: designSystemShadowTokens,
} as const;

export type Button3DVariantDoc = Readonly<{
  variant: string;
  description: string;
  hasCanvas: boolean;
}>;

export const designSystemButton3DVariants: ReadonlyArray<Button3DVariantDoc> = [
  { variant: "primary", description: "Pill call-to-action with the shared-canvas WebGL motif.", hasCanvas: true },
  { variant: "card", description: "Full-surface card link; translucent so the motif shows through.", hasCanvas: true },
  { variant: "nav", description: "Header navigation item with a subtle motif.", hasCanvas: true },
  { variant: "inlineLink", description: "Inline internal text link (flat, no WebGL).", hasCanvas: false },
  { variant: "externalLink", description: "External / mailto / tel link (flat, no WebGL).", hasCanvas: false },
  { variant: "pillLink", description: "Outlined pill for a row of secondary links (flat, no WebGL).", hasCanvas: false },
] as const;
