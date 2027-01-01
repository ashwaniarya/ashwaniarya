export const homepageHeroCopyConfiguration = {
  headline: "Ashwani Arya",
  descriptionLines: [
    "Frontend engineer in Bengaluru, 6 years. I build data-heavy dashboards, embeddable widgets and real-time UI.",
    "React, Next.js and TypeScript. Looking for a long-term role. Open to remote or Bengaluru.",
  ],
} as const;

/** About me copy. Source: the Frontend resume summary (job details live in the Experience timeline). */
export const homepageAboutMeCopyConfiguration = {
  sectionHeading: "About me",
  paragraphs: [
    "Frontend engineer with 6 years building React and TypeScript products. Most of my work has been data-heavy dashboards, embeddable widgets and real-time UI, with enough Node.js and FastAPI to ship features end to end.",
    "Some of it was on screens where mistakes are costly: payments, KYC onboarding, investment flows and live calls inside online stores. I want to go deeper into that kind of work, where reliability and security matter most.",
    "Looking for a long-term role on a product team. Open to remote or Bengaluru.",
  ],
} as const;

export const homepageProjectsSectionCopyConfiguration = {
  sectionHeading: "Case studies",
  sectionIntroLines: [
    "Longer write-ups of production work at Cignara (formerly getbujo) and AIClicks: live video, a browser extension, an AI copilot and an analytics dashboard.",
  ],
} as const;

export const homepageTechnologyStackSectionCopyConfiguration = {
  sectionHeading: "Technology stack",
  sectionIntroLines: [
    "Frontend first, with enough backend to ship a feature end to end.",
  ],
} as const;

export const homepageHeroMediaConfiguration = {
  profileImage: {
    pngSrc: "/images/homepage-profile.png",
    webpSrc: "/images/homepage-profile.webp",
    alt: "Arya profile portrait",
  },
} as const;
