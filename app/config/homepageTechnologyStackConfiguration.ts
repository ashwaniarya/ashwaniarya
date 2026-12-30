export type TechnologyStackCategoryRecord = Readonly<{
  categoryTitle: string;
  itemLabels: readonly string[];
}>;

/** Tiered by how much each one is used. visx, OIDC, NestJS, MySQL, embeddings, Cypress and Datadog were dropped on purpose. */
export const homepageTechnologyStackCategoriesConfiguration = [
  {
    categoryTitle: "Primary",
    itemLabels: [
      "TypeScript",
      "React",
      "Next.js",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "TanStack Query / Redux / React Context",
      "Design systems",
      "UI/UX + usability",
      "Accessibility (WCAG)",
      "Web performance",
      "Cross-browser support",
      "REST APIs",
      "Node.js",
    ],
  },
  {
    categoryTitle: "Secondary",
    itemLabels: [
      "Playwright",
      "Vitest",
      "Storybook",
      "WebSockets / Socket.io",
      "PostHog",
      "GitHub Actions",
      "Docker + AWS",
    ],
  },
  {
    categoryTitle: "Tertiary",
    itemLabels: [
      "React Native",
      "Three.js / GSAP / WebGL",
      "Chrome extensions",
      "Express",
      "Python + FastAPI",
      "PostgreSQL",
      "Prisma",
      "MongoDB",
      "Redis + BullMQ",
      "Stripe",
      "LangGraph + MCP",
    ],
  },
] as const satisfies readonly TechnologyStackCategoryRecord[];
