import type { CaseStudyPagePath } from "@/app/config/portfolioCaseStudiesConfiguration";
import {
  pulseboardCaseStudyPagePath,
  pulseboardLiveAppUrl,
  pulseboardOverviewScreenshot,
  pulseboardSourceRepositoryUrl,
} from "@/app/config/portfolioPulseboardCaseStudyConfiguration";

export type SelectedWorkScreenshotPreviewConfiguration = Readonly<{
  previewKind: "screenshot";
  webpSrc: string;
  pngSrc: string;
  alt: string;
  width: number;
  height: number;
}>;

/** @deprecated Use `SelectedWorkScreenshotPreviewConfiguration` in new code. */
export type SelectedWorkScreenshotConfiguration = SelectedWorkScreenshotPreviewConfiguration;

export type SelectedWorkCodePreviewConfiguration = Readonly<{
  previewKind: "code";
  accessibilityLabel: string;
  codeLines: readonly string[];
}>;

export type SelectedWorkTilePreviewConfiguration =
  | SelectedWorkScreenshotPreviewConfiguration
  | SelectedWorkCodePreviewConfiguration;

export type SelectedWorkRecord = Readonly<{
  slug: string;
  title: string;
  kicker: string;
  /** One short sentence for the card; it is clamped to two lines, so keep it under ~60 characters. */
  tagline: string;
  summary: string;
  liveUrl: string;
  /** Footer cue when there is no case study and `liveUrl` is not a live app (contact or source). */
  cueLabel?: string;
  sourceUrl?: string;
  /** Internal case-study page; when set, the card opens it instead of `liveUrl`. */
  caseStudyHref?: CaseStudyPagePath;
  stackLabels: readonly string[];
  tilePreview: SelectedWorkTilePreviewConfiguration;
}>;

export const homepageSelectedWorkSectionCopyConfiguration = {
  sectionHeading: "Selected work",
  sectionIntroLines: [
    "Things I built myself, from the first version to deployment.",
  ],
  caseStudyCueLabel: "Case study",
  liveCueLabel: "Open the live app",
  liveLinkLabel: "Live",
  sourceLinkLabel: "Source",
} as const;

const portfolioSelectedWork = [
  {
    slug: "automixpilot",
    title: "AutoMixPilot",
    kicker: "Music-channel SaaS",
    tagline: "Plans, composes and renders music mixes on a schedule.",
    summary:
      "Plans, composes, and renders music mixes on a schedule. Express and Prisma API, BullMQ worker with ffmpeg and AI adapters, Next.js 15 dashboard, tiered file retention, and a disk guard.",
    liveUrl: "https://mixpilot-web-three.vercel.app",
    stackLabels: ["Next.js 15", "Express", "Prisma", "BullMQ"],
    tilePreview: {
      previewKind: "screenshot",
      webpSrc: "/images/work/automixpilot.webp",
      pngSrc: "/images/work/automixpilot.png",
      alt: "AutoMixPilot landing page: music channel on autopilot with genre controls and a waveform hero.",
      width: 1024,
      height: 594,
    },
  },
  {
    slug: "shop-management",
    title: "Shop Management",
    kicker: "Parts-shop operations",
    tagline: "Inventory and invoicing for parts shops.",
    summary:
      "Inventory and invoicing for parts shops. Express, Prisma, PostgreSQL, Next.js 15, and OIDC with PKCE. Deadlock-free invoices in one transaction with ordered locks; a single-origin proxy fixed DNS failures on Indian carriers.",
    liveUrl: "https://github.com/ashwaniarya/shop-management",
    cueLabel: "View the source",
    stackLabels: ["Next.js 15", "Express", "Prisma"],
    tilePreview: {
      previewKind: "screenshot",
      webpSrc: "/images/work/shop-management.webp",
      pngSrc: "/images/work/shop-management.png",
      alt: "Shop Management sign-in screen for the parts counter workstation.",
      width: 1024,
      height: 594,
    },
  },
  {
    slug: "pulseboard",
    title: "Pulseboard",
    kicker: "Dashboard and design system",
    tagline: "Clinic analytics with a token-based design system.",
    summary:
      "Clinic-operations analytics with a token-based design system documented in Storybook with axe checks, visx charts and a virtualized table.",
    liveUrl: pulseboardLiveAppUrl,
    sourceUrl: pulseboardSourceRepositoryUrl,
    caseStudyHref: pulseboardCaseStudyPagePath,
    stackLabels: ["React 19", "Tailwind 4", "Storybook", "Cypress"],
    tilePreview: pulseboardOverviewScreenshot,
  },
  {
    slug: "scroll-engine",
    title: "scroll-engine",
    kicker: "Open-source 3D scroll engine",
    tagline: "A TypeScript engine for scroll-driven 3D sites.",
    summary:
      "A TypeScript engine for scroll-driven 3D sites: composited layer renderers, GLSL shader layers and visibility culling.",
    liveUrl: "https://scroll-engine.syncoderslabs.com",
    sourceUrl: "https://github.com/ashwaniarya/scroll-engine",
    stackLabels: ["TypeScript", "Three.js", "GSAP", "Vitest"],
    tilePreview: {
      previewKind: "screenshot",
      webpSrc: "/images/work/scroll-engine.webp",
      pngSrc: "/images/work/scroll-engine.png",
      alt: "scroll-engine demo title: layered renders, one scroll, live props.",
      width: 1200,
      height: 750,
    },
  },
  {
    slug: "mindflow",
    title: "MindFlow",
    kicker: "Agent that builds mind maps",
    tagline: "A LangGraph agent that plans mind maps.",
    summary:
      "A ReAct agent in LangGraph that plans a mind map through tools, with a step budget and streamed reasoning. Predicted branch colours, tidy-tree Smart Align, and double-click markdown editing on the canvas.",
    liveUrl: "https://mindflow-ai-sepia.vercel.app",
    stackLabels: ["React Flow", "LangGraph", "Gemini", "Tailwind 4"],
    tilePreview: {
      previewKind: "screenshot",
      webpSrc: "/images/work/mindflow.webp",
      pngSrc: "/images/work/mindflow.png",
      alt: "MindFlow canvas showing a colour-coded mind map about SEO visibility with a history sidebar.",
      width: 1200,
      height: 750,
    },
  },
  {
    slug: "trinetra",
    title: "TRINETRA",
    kicker: "Scroll-told film promo",
    tagline: "A seven-screen scroll-told promo for a mythic epic.",
    summary:
      "Seven-screen promo for a mythic epic, told through scroll. Instanced yantra mandala, PMREM-lit gold trishul, nebula and god-ray shader passes, ACES tone mapping.",
    liveUrl: "https://trinetra.syncoderslabs.com",
    sourceUrl: "https://github.com/ashwaniarya/trinetra",
    stackLabels: ["Three.js", "GLSL", "GSAP ScrollTrigger"],
    tilePreview: {
      previewKind: "screenshot",
      webpSrc: "/images/work/trinetra.webp",
      pngSrc: "/images/work/trinetra.png",
      alt: "TRINETRA title card in gold serif type over drifting embers.",
      width: 1200,
      height: 750,
    },
  },
] as const satisfies readonly SelectedWorkRecord[];

export function getAllSelectedWork(): readonly SelectedWorkRecord[] {
  return portfolioSelectedWork;
}
