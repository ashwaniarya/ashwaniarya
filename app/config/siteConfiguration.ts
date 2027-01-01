import { homepageSectionAnchorConfiguration } from "@/app/config/homepageSectionAnchorConfiguration";

export type NavigationLink = Readonly<{
  label: string;
  href: string;
}>;

export const primaryHomepageNavigationHref = {
  home: `/#${homepageSectionAnchorConfiguration.homeSectionDomId}`,
  about: `/#${homepageSectionAnchorConfiguration.aboutSectionDomId}`,
  work: `/#${homepageSectionAnchorConfiguration.selectedWorkSectionDomId}`,
  projects: `/#${homepageSectionAnchorConfiguration.projectsSectionDomId}`,
  contact: `/#${homepageSectionAnchorConfiguration.contactSectionDomId}`,
} as const;

const productionSiteOrigin = "https://ashwaniarya.vercel.app";

export const siteOriginUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || productionSiteOrigin
).replace(/\/$/, "");

export const siteIdentityConfiguration = {
  siteName: "Ashwani Arya",
  /**
   * Homepage `<title>`. Deliberately longer than `siteName`: three other engineers
   * named Ashwani Arya outrank this site, so the title has to carry the role and
   * stack terms that separate them.
   */
  homepageTitle: "Ashwani Arya: Frontend Engineer, Bengaluru",
  siteDescription:
    "Portfolio of Ashwani Arya, frontend engineer in Bengaluru with 6 years building React and TypeScript products.",
  homepageDescription:
    "Frontend engineer in Bengaluru, 6 years. I build data-heavy dashboards, embeddable widgets and real-time UI in React, Next.js and TypeScript. Looking for a long-term role, remote or Bengaluru.",
  ownerName: "Ashwani Arya",
  ownerJobTitle: "Frontend Engineer",
  ownerLocality: "Bengaluru",
  ownerCountry: "India",
  socialProfileUrls: [
    "https://github.com/ashwaniarya",
  ],
  expertiseAreas: [
    "Frontend engineering",
    "Frontend architecture",
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "React Native",
    "State management",
    "Design systems",
    "Storybook",
    "React Testing Library",
    "Web performance",
    "WebSockets",
    "Tailwind CSS",
    "Node.js",
    "REST API design",
  ],
} as const;

export const navigationConfiguration = {
  navigationLinks: [
    { label: "Home", href: primaryHomepageNavigationHref.home },
    { label: "About", href: primaryHomepageNavigationHref.about },
    { label: "Work", href: primaryHomepageNavigationHref.work },
    { label: "Case studies", href: primaryHomepageNavigationHref.projects },
    { label: "Contact", href: primaryHomepageNavigationHref.contact },
  ] satisfies ReadonlyArray<NavigationLink>,
  phoneHeaderCallToActionHref: primaryHomepageNavigationHref.contact,
} as const;

/**
 * Page shell padding (with `meshEditorialSurfacePolicy`): per-side sum ≈ 24px / 36px / 64px
 * below narrowPhoneMinWidth / 420–639px / sm+ so ultra-narrow phones are not double-guttered by main+mesh.
 */
export const layoutConfiguration = {
  maximumPageWidthClassName: "max-w-5xl",
  pageHorizontalPaddingClassName: "px-2 narrowPhoneUp:px-5 sm:px-8",
  pageVerticalPaddingClassName: "py-6 narrowPhoneUp:py-8 sm:py-10",
  /** Tighter vertical padding below `sm` so the sticky bar wastes less viewport. */
  headerVerticalPaddingClassName: "py-2 sm:py-4",
  footerVerticalPaddingClassName: "py-6",
} as const;

export const searchConfiguration = {
  minimumQueryLength: 2,
  maximumSearchResults: 10,
} as const;

export const footerConfiguration = {
  /** Shown after the © year in `SiteFooter` (name + short descriptor). */
  footerCopyrightAttributionLine:
    "Ashwani Arya, frontend engineer in Bengaluru. Open to remote or Bengaluru.",
} as const;

export const siteConfiguration = {
  ...siteIdentityConfiguration,
  ...navigationConfiguration,
  layoutConfiguration,
  searchConfiguration,
  footerConfiguration,
} as const;
