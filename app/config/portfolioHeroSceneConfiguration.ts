import { getCaseStudyBySlug } from "@/app/config/portfolioCaseStudiesConfiguration";
import { getAllSelectedWork } from "@/app/config/portfolioSelectedWorkConfiguration";

export type HeroSceneCardVariant =
  | "waveform"
  | "invoiceTable"
  | "virtualTable"
  | "poster"
  | "wireCube"
  | "nodeGraph"
  | "joinTimer"
  | "pipelineStages";

export type HeroSceneCardRecord = Readonly<{
  slug: string;
  source: "selectedWork" | "caseStudy";
  cardVariant: HeroSceneCardVariant;
  accentColor: string;
  featureTags: readonly string[];
  posterWord?: string;
}>;

export type ResolvedHeroSceneCard = HeroSceneCardRecord &
  Readonly<{ title: string; linkHref: string }>;

const heroSceneCards: readonly HeroSceneCardRecord[] = [
  {
    slug: "pulseboard",
    source: "selectedWork",
    cardVariant: "virtualTable",
    accentColor: "#0B4FD6",
    featureTags: ["Token design system", "Storybook + axe checks", "visx charts", "Virtualized table"],
  },
  {
    slug: "aiclicks",
    source: "caseStudy",
    cardVariant: "pipelineStages",
    accentColor: "#00776A",
    featureTags: ["Recharts dashboards", "Bulk tagging", "Filters saved in the URL", "Data Explorer"],
  },
  {
    slug: "getbujo",
    source: "caseStudy",
    cardVariant: "joinTimer",
    accentColor: "#0B4FD6",
    featureTags: ["Live video on SSR storefronts", "Zoom join 24s → 6s", "Chrome extension", "AI copilot"],
  },
  {
    slug: "automixpilot",
    source: "selectedWork",
    cardVariant: "waveform",
    accentColor: "#6B3FD0",
    featureTags: ["Next.js 15 dashboard", "Express + Prisma API", "BullMQ ffmpeg worker", "Tiered file retention"],
  },
  {
    slug: "mindflow",
    source: "selectedWork",
    cardVariant: "nodeGraph",
    accentColor: "#B3125F",
    featureTags: ["LangGraph ReAct agent", "Streamed reasoning", "Smart Align layout", "Markdown canvas editing"],
  },
  {
    slug: "scroll-engine",
    source: "selectedWork",
    cardVariant: "wireCube",
    accentColor: "#00776A",
    featureTags: ["Composited layer renderers", "GLSL shader layers", "Visibility culling", "TypeScript engine"],
  },
  {
    slug: "shop-management",
    source: "selectedWork",
    cardVariant: "invoiceTable",
    accentColor: "#B3125F",
    featureTags: ["Deadlock-free invoices", "Ordered locks", "OIDC with PKCE", "Single-origin proxy"],
  },
  {
    slug: "trinetra",
    source: "selectedWork",
    cardVariant: "poster",
    accentColor: "#6B3FD0",
    featureTags: ["Seven-screen scroll story", "Instanced yantra mandala", "PMREM-lit trishul", "ACES tone mapping"],
    posterWord: "TRINETRA",
  },
];

function resolveHeroSceneCard(card: HeroSceneCardRecord): ResolvedHeroSceneCard {
  if (card.source === "caseStudy") {
    const caseStudy = getCaseStudyBySlug(card.slug);
    if (!caseStudy) throw new Error(`Hero scene card "${card.slug}" has no case study`);
    return { ...card, title: caseStudy.company, linkHref: `/work/${caseStudy.slug}` };
  }
  const selectedWork = getAllSelectedWork().find((work) => work.slug === card.slug);
  if (!selectedWork) throw new Error(`Hero scene card "${card.slug}" has no selected work`);
  return { ...card, title: selectedWork.title, linkHref: selectedWork.caseStudyHref ?? selectedWork.liveUrl };
}

export function getHeroSceneCards(): readonly ResolvedHeroSceneCard[] {
  return heroSceneCards.map(resolveHeroSceneCard);
}
