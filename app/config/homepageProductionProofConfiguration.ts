export type ProductionProofMetricKey =
  | "getbujoZoomJoinTime"
  | "getbujoWidgetSessions"
  | "uipathSupportedApis"
  | "aiclicksChartViews"
  | "tapInvestFrontendFromScratch"
  | "tapInvestSingleCodebase"
  | "tapInvestOnboardingTime"
  | "aiclicksMentionDetectionAccuracy";

/** Where a card's fact comes from. Timeline cards are checked against the Experience copy by test. */
export const experienceTimelineSourceReference = "Experience timeline";

export type ProductionProofMetricRecord = Readonly<{
  metricKey: ProductionProofMetricKey;
  /**
   * For `experienceTimelineSourceReference` cards this must appear inside the Experience timeline
   * copy (with "→" read as "to"); the drift guard in `homepageProductionProofConfiguration.test.ts`
   * enforces it. Other cards cite their source in `sourceReference`.
   */
  valueLabel: string;
  metricLabel: string;
  /** Company the work was built at, shown as a "Built at" pill (exact name as in the Experience timeline). */
  builtAt: "Cignara" | "UiPath" | "AIClicks" | "Tap Invest";
  /** True only when the work shipped to production; shows the "In production" pill. */
  inProduction: boolean;
  /** Optional detail under the value. The company lives in `builtAt`, so it is not repeated here. */
  contextLine?: string;
  /** Fact source, kept in config so reviewers can trace every card. Not rendered. */
  sourceReference: string;
}>;

export const homepageProductionProofSectionCopyConfiguration = {
  sectionHeading: "Outcomes achieved",
  sectionIntroLines: [
    "Results from Cignara, UiPath, AIClicks and Tap Invest. The roles behind them are in Experience below.",
  ],
  /** Differs from the section heading so the two landmarks have unique names (axe landmark-unique). */
  carouselLabel: "Outcome cards",
  builtAtPillPrefix: "Built at",
  inProductionPillLabel: "In production",
} as const;

export const homepageProductionProofMetricsConfiguration = [
  {
    metricKey: "getbujoZoomJoinTime",
    valueLabel: "24s → 6s",
    metricLabel: "Zoom join time",
    builtAt: "Cignara",
    inProduction: true,
    contextLine: "Live video calls inside online stores, with one global call UI and clear join states.",
    sourceReference: experienceTimelineSourceReference,
  },
  {
    metricKey: "getbujoWidgetSessions",
    valueLabel: "100K-150K",
    metricLabel: "Widget sessions",
    builtAt: "Cignara",
    inProduction: true,
    contextLine: "With 4K-5K opens. Embeddable shopping widget, isolated with Shadow DOM.",
    sourceReference: experienceTimelineSourceReference,
  },
  {
    metricKey: "uipathSupportedApis",
    valueLabel: "200+",
    metricLabel: "Third-party APIs supported",
    builtAt: "UiPath",
    inProduction: false,
    contextLine: "One schema-driven node component for the low-code workflow builder.",
    sourceReference: experienceTimelineSourceReference,
  },
  {
    metricKey: "aiclicksChartViews",
    valueLabel: "20+",
    metricLabel: "Chart and table views",
    builtAt: "AIClicks",
    inProduction: true,
    contextLine: "React and Recharts, from the UI to the API.",
    sourceReference: experienceTimelineSourceReference,
  },
  {
    metricKey: "tapInvestFrontendFromScratch",
    valueLabel: "Built from scratch",
    metricLabel: "Frontend web app",
    builtAt: "Tap Invest",
    inProduction: true,
    contextLine: "State management, CI/CD and an atomic design system.",
    sourceReference: "Ashwani, 25 Nov 2026 2:10 PM IST, relayed by Head",
  },
  {
    metricKey: "tapInvestSingleCodebase",
    valueLabel: "Web + Android",
    metricLabel: "One codebase",
    builtAt: "Tap Invest",
    inProduction: true,
    contextLine: "Investor app built on a server-driven UI engine in React and React Native.",
    sourceReference: "Frontend resume, Tap Invest section",
  },
  {
    metricKey: "tapInvestOnboardingTime",
    valueLabel: "2-3 days → 3-4 hrs",
    metricLabel: "Onboarding time",
    builtAt: "Tap Invest",
    inProduction: true,
    contextLine: "Automated onboarding for new asset-leasing businesses, from document checks to the listing on the app",
    sourceReference: experienceTimelineSourceReference,
  },
  {
    metricKey: "aiclicksMentionDetectionAccuracy",
    valueLabel: "90% → 98%",
    metricLabel: "Mention-detection accuracy",
    builtAt: "AIClicks",
    inProduction: true,
    contextLine: "Fixed tag scraping logic and text extraction to raise detection accuracy.",
    sourceReference: experienceTimelineSourceReference,
  },
] as const satisfies readonly ProductionProofMetricRecord[];
