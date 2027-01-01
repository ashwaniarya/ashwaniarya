export type WorkHistoryRoleRecord = Readonly<{
  roleKey: string;
  company: string;
  title: string;
  /** Plain-text range, e.g. "Apr 2026 to Nov 2026". */
  dateRange: string;
  /** Short tag such as "Contract, ended". Optional. */
  engagementLabel?: string;
  detailLines: readonly string[];
}>;

export const homepageWorkHistorySectionCopyConfiguration = {
  sectionHeading: "Experience",
  sectionIntroLines: ["Every role since 2019, newest first."],
  educationLine:
    "B.E. Computer Science, JSS Academy of Technical Education, 2019. React Performance v2 course, Master.dev, 2026.",
} as const;

/** Newest first. Titles, contract labels and details follow the Frontend resume. */
export const homepageWorkHistoryConfiguration = [
  {
    roleKey: "aiclicks",
    company: "AIClicks",
    title: "Product Engineer",
    dateRange: "Apr 2026 to Nov 2026",
    engagementLabel: "Remote contract, ended",
    detailLines: [
      "Built 20+ chart and data-table views in React and Recharts, from the UI to the API.",
      "Prototyped and built the Action page: it parses posts and comments from 6 platforms, drafts replies with an LLM, and gives users a fast UI to work through them.",
      "Rebuilt the Prompt Analytics UI with optimistic updates, and designed the tagging system used to tag and filter in bulk across the product.",
      "Also raised mention-detection accuracy from 90% to 98% across 6 platforms.",
    ],
  },
  {
    roleKey: "getbujo",
    company: "Cignara",
    title: "Founding Engineer, Frontend",
    dateRange: "Dec 2024 to Feb 2026",
    engagementLabel: "Contract, formerly getbujo",
    detailLines: [
      "First frontend engineer. Built the embeddable shopping widget with Shadow DOM isolation. It delivered 100K to 150K sessions, with 4K to 5K opens.",
      "Built live video calls that survive page navigations. Moved calling into a global UI with clear join states and cut Zoom join time from 24s to 6s.",
      "Owned the merchant dashboard, including sign-in and routing, and built a Manifest V3 Chrome extension.",
      "Built the chat UI for an AI sales copilot and moved it from REST to WebSockets.",
    ],
  },
  {
    roleKey: "msquare",
    company: "Msquare Labs (client: Genpact)",
    title: "Senior React Native Consultant",
    dateRange: "Feb 2024 to Aug 2024",
    engagementLabel: "Contract",
    detailLines: [
      "Delivered production React Native apps and responsive landing pages for client projects.",
    ],
  },
  {
    roleKey: "uipath",
    company: "UiPath",
    title: "Software Development Engineer 2, Frontend",
    dateRange: "Oct 2023 to Feb 2024",
    detailLines: [
      "Built a configurable, schema-driven node component that lets 200+ third-party APIs plug into the low-code workflow builder.",
      "Improved frontend failure alerts and error observability.",
    ],
  },
  {
    roleKey: "tapinvest",
    company: "Tap Invest",
    title: "Frontend Engineer, Full-Stack",
    dateRange: "Dec 2021 to Aug 2023",
    detailLines: [
      "Started as the only engineer and later led a team of 3.",
      "Architected the frontend web app from scratch: state management, CI/CD and an atomic design system.",
      "Built a server-driven UI engine in React and React Native, so screens could be updated from the server. Shipped the investor app to web and Android from a single codebase.",
      "Led delivery of the investment flows, including business logic for investments and payments.",
      "Automated onboarding for asset-leasing companies, from document checks to the public listing page, cutting it from 2-3 days to 3-4 hours.",
    ],
  },
  {
    roleKey: "geekyants",
    company: "GeekyAnts",
    title: "Software Engineer",
    dateRange: "Feb 2020 to Dec 2021",
    detailLines: [
      "Sole frontend engineer for Mobile Premier League's Indonesia app in React Native: multi-region payments, sign-in, coupons and KYC onboarding.",
      "Helped set up component testing with React Testing Library and Jest.",
      "Built a priority-based modal system and a shared UI component library used across client web apps.",
    ],
  },
  {
    roleKey: "backtick",
    company: "BackTick Infotech",
    title: "Co-founder",
    dateRange: "Aug 2019 to Feb 2020",
    detailLines: [],
  },
] as const satisfies readonly WorkHistoryRoleRecord[];
