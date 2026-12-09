import { getCaseStudyBySlug } from "@/app/config/portfolioCaseStudiesConfiguration";
import { getAllSelectedWork } from "@/app/config/portfolioSelectedWorkConfiguration";

export type HeroSceneCardVariant =
  | "waveform"
  | "terminal"
  | "invoiceTable"
  | "virtualTable"
  | "secureLink"
  | "agentChat"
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
    slug: "automixpilot",
    source: "selectedWork",
    cardVariant: "waveform",
    accentColor: "#6B3FD0",
    featureTags: ["BullMQ ffmpeg worker", "Next.js 15 dashboard", "Express + Prisma API", "Tiered file retention"],
  },
  {
    slug: "postgres-mcp",
    source: "selectedWork",
    cardVariant: "terminal",
    accentColor: "#00776A",
    featureTags: ["Permission-gated Postgres", "MCP for AI agents", "Org invitations", "Live Prisma migrations"],
  },
  {
    slug: "shop-management",
    source: "selectedWork",
    cardVariant: "invoiceTable",
    accentColor: "#B3125F",
    featureTags: ["Deadlock-free invoices", "Ordered locks", "OIDC with PKCE", "Single-origin proxy"],
  },
  {
    slug: "pulseboard",
    source: "selectedWork",
    cardVariant: "virtualTable",
    accentColor: "#0B4FD6",
    featureTags: ["Token design system", "Storybook + axe checks", "visx charts", "Virtualized table"],
  },
  {
    slug: "ai-secure-share",
    source: "selectedWork",
    cardVariant: "secureLink",
    accentColor: "#B3125F",
    featureTags: ["End-to-end encryption", "Shares AI answers", "Prompts never in the clear"],
  },
  {
    slug: "agent-dev-tools",
    source: "selectedWork",
    cardVariant: "agentChat",
    accentColor: "#6B3FD0",
    featureTags: ["grok-web-sdk", "PromptBoard overlay", "trello-skill plugin", "Grok without an API key"],
  },
  {
    slug: "syncoderslabs",
    source: "selectedWork",
    cardVariant: "poster",
    accentColor: "#00776A",
    featureTags: ["AI-native agency site", "Three.js", "GSAP", "Vite + TypeScript"],
    posterWord: "SYNCODERS",
  },
  {
    slug: "scroll-engine",
    source: "selectedWork",
    cardVariant: "wireCube",
    accentColor: "#0B4FD6",
    featureTags: ["Composited layer renderers", "GLSL shader layers", "Visibility culling", "TypeScript engine"],
  },
  {
    slug: "mindflow",
    source: "selectedWork",
    cardVariant: "nodeGraph",
    accentColor: "#B3125F",
    featureTags: ["LangGraph ReAct agent", "Streamed reasoning", "Smart Align layout", "Markdown canvas editing"],
  },
  {
    slug: "trinetra",
    source: "selectedWork",
    cardVariant: "poster",
    accentColor: "#6B3FD0",
    featureTags: ["Seven-screen scroll story", "Instanced yantra mandala", "PMREM-lit trishul", "ACES tone mapping"],
    posterWord: "TRINETRA",
  },
  {
    slug: "getbujo",
    source: "caseStudy",
    cardVariant: "joinTimer",
    accentColor: "#0B4FD6",
    featureTags: ["Live video on SSR storefronts", "Zoom join 24s → 6s", "Chrome extension", "AI copilot"],
  },
  {
    slug: "aiclicks",
    source: "caseStudy",
    cardVariant: "pipelineStages",
    accentColor: "#00776A",
    featureTags: ["Five repositories", "Multi-stage LLM pipeline", "Brotli cited-sources payload", "Citations GIN index"],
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
