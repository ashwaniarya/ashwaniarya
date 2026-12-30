import { createElement } from "react";
import { TbArrowLeft } from "react-icons/tb";

import { LuLayoutDashboard } from "react-icons/lu";
import { AccentIcon } from "@/app/components/layout/AccentIcon";
import { InteractiveLink } from "@/app/components/content/InteractiveLink";
import type {
  PulseboardCaseStudyConfiguration,
  PulseboardCaseStudyLinkRecord,
} from "@/app/config/portfolioPulseboardCaseStudyConfiguration";
import { resolvePulseboardCaseStudyLinkIcon } from "@/app/config/pulseboardCaseStudyIconRegistry";
import { primaryHomepageNavigationHref } from "@/app/config/siteConfiguration";
import {
  caseStudyArticleShellPolicy,
  editorialGradientTitlePolicy,
  pulseboardCaseStudyPagePolicy,
  type Button3DVariant,
} from "@/app/constants/policy";
import { BodyText, Heading } from "@/design-system/tokens/Typography";

import { ExternalTextLink } from "../ExternalTextLink";
import { PulseboardChipList } from "./PulseboardChipList";

export type PulseboardCaseStudyHeaderProps = Readonly<{
  header: PulseboardCaseStudyConfiguration["header"];
  links: PulseboardCaseStudyConfiguration["links"];
}>;

type PulseboardCaseStudyHeaderLinkProps = Readonly<{
  link: PulseboardCaseStudyLinkRecord;
  variant: Button3DVariant;
}>;

function PulseboardCaseStudyHeaderLink({ link, variant }: PulseboardCaseStudyHeaderLinkProps) {
  return (
    <ExternalTextLink
      href={link.href}
      isExternal
      variant={variant}
      className={pulseboardCaseStudyPagePolicy.headerLinkButtonClassName}
    >
      {createElement(resolvePulseboardCaseStudyLinkIcon(link.linkKey), {
        "aria-hidden": true,
        className: pulseboardCaseStudyPagePolicy.headerLinkIconClassName,
      })}
      {link.label}
    </ExternalTextLink>
  );
}

export function PulseboardCaseStudyHeader({ header, links }: PulseboardCaseStudyHeaderProps) {
  return (
    <header className={caseStudyArticleShellPolicy.caseStudyHeaderCardClassName}>
      <InteractiveLink
        variant="inlineLink"
        href={primaryHomepageNavigationHref.work}
        className={pulseboardCaseStudyPagePolicy.backLinkClassName}
      >
        <TbArrowLeft aria-hidden className={pulseboardCaseStudyPagePolicy.backLinkIconClassName} />
        {header.backLinkLabel}
      </InteractiveLink>
      <div className={pulseboardCaseStudyPagePolicy.titleBlockClassName}>
        <p className={pulseboardCaseStudyPagePolicy.kickerRowClassName}>
          <AccentIcon icon={LuLayoutDashboard} size={16} />
          {header.kicker}
        </p>
        <Heading level="h1" className={editorialGradientTitlePolicy.gradientTextClassName}>
          {header.title}
        </Heading>
        <BodyText className="text-textSecondary">{header.tagline}</BodyText>
      </div>
      <div className={pulseboardCaseStudyPagePolicy.stackAndLinksBlockClassName}>
        <PulseboardChipList chipLabels={header.stackLabels} />
        <ul className={pulseboardCaseStudyPagePolicy.headerLinkListClassName}>
          <li>
            <PulseboardCaseStudyHeaderLink link={links.primaryLink} variant="primary" />
          </li>
          {links.secondaryLinks.map((link) => (
            <li key={link.linkKey}>
              <PulseboardCaseStudyHeaderLink link={link} variant="pillLink" />
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
