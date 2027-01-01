export type TechnologyStackCategoryRecord = Readonly<{
  categoryTitle: string;
  itemLabels: readonly string[];
}>;

/** Same groups and order as the Frontend resume. */
export const homepageTechnologyStackCategoriesConfiguration = [
  {
    categoryTitle: "Frontend",
    itemLabels: [
      "React 19",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "React Native",
      "Vue 3",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
    ],
  },
  {
    categoryTitle: "Architecture and design",
    itemLabels: [
      "Frontend architecture",
      "Redux Toolkit",
      "TanStack Query",
      "Reusable components",
      "Design systems",
      "Storybook",
      "API contract design",
      "Shadow DOM",
      "Chrome extensions (MV3)",
    ],
  },
  {
    categoryTitle: "Performance and charts",
    itemLabels: [
      "Core Web Vitals",
      "SSR / CSR",
      "TanStack Virtual",
      "TanStack Table",
      "WebSockets",
      "Streaming UI",
      "Recharts",
      "Highcharts",
      "visx",
    ],
  },
  {
    categoryTitle: "Testing",
    itemLabels: [
      "React Testing Library",
      "Jest",
      "Vitest",
    ],
  },
  {
    categoryTitle: "Backend and tooling",
    itemLabels: [
      "Node.js",
      "Express",
      "REST APIs",
      "PostgreSQL",
      "Vite",
      "Webpack",
      "GitHub Actions",
    ],
  },
  {
    categoryTitle: "AI workflow",
    itemLabels: [
      "Claude Code",
      "Codex",
      "MCP",
    ],
  },
] as const satisfies readonly TechnologyStackCategoryRecord[];
