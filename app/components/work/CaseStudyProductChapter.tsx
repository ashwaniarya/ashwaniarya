import type {
  CaseStudyProductChapterConfiguration,
  CaseStudyProductChapterIntroductionSectionConfiguration,
} from "@/app/config/portfolioCaseStudiesConfiguration";
import { LuCheck, LuTarget } from "react-icons/lu";

import { AccentIcon, resolveSectionTitleIcon } from "@/app/components/layout/AccentIcon";
import { caseStudyProductChapterPolicy, chipPolicy } from "@/app/constants/policy";
import { BodyText, Caption, Heading } from "@/design-system/tokens/Typography";

import { EmphasizedFigures } from "./EmphasizedFigures";
import { ExternalTextLink } from "./ExternalTextLink";
import { CaseStudyProductChapterIllustration } from "./CaseStudyProductChapterIllustration";
import {
  CaseStudyProductImpactSnapshot,
  productImpactSnapshotHasRenderableContent,
} from "./CaseStudyProductImpactSnapshot";

export type CaseStudyProductChapterProps = Readonly<{
  chapter: CaseStudyProductChapterConfiguration;
}>;

function CaseStudyProductChapterIntroductionSection({
  section,
}: Readonly<{
  section: CaseStudyProductChapterIntroductionSectionConfiguration;
}>) {
  return (
    <div
      className={
        caseStudyProductChapterPolicy.productChapterIntroductionSectionBlockClassName
      }
    >
      <AccentIcon
        icon={resolveSectionTitleIcon(section.sectionHeading)}
        className={caseStudyProductChapterPolicy.productChapterIntroductionIconClassName}
      />
      <div className="min-w-0">
        <h4 className={caseStudyProductChapterPolicy.productChapterIntroductionHeadingClassName}>
          {section.sectionHeading}
        </h4>
        <BodyText className="text-textPrimary">
          <EmphasizedFigures text={section.sectionBody} />
        </BodyText>
      </div>
    </div>
  );
}

export function CaseStudyProductChapter({
  chapter,
}: CaseStudyProductChapterProps) {
  const productImpactSnapshotConfiguration = chapter.productImpactSnapshot;
  const chapterShowsProductImpactSnapshot =
    productImpactSnapshotConfiguration !== undefined &&
    productImpactSnapshotHasRenderableContent(productImpactSnapshotConfiguration);

  return (
    <div className={caseStudyProductChapterPolicy.shellFlexClassName}>
      <div className="min-w-0 flex-1">
        <div className={caseStudyProductChapterPolicy.chapterTitleRowClassName}>
          <Heading level="h3">{chapter.heading}</Heading>
          <span className={chipPolicy.neutralClassName}>{chapter.segmentLabel}</span>
        </div>

        <div className={caseStudyProductChapterPolicy.productChapterLinkRowClassName}>
          {chapter.productPageLink ? (
            <div
              className={
                chapter.availabilityCaption
                  ? caseStudyProductChapterPolicy.productPageLinkAvailabilityStackClassName
                  : undefined
              }
            >
              <div>
                <ExternalTextLink href={chapter.productPageLink.url} isExternal>
                  {chapter.productPageLink.label}
                </ExternalTextLink>
              </div>
              {chapter.availabilityCaption ? (
                <Caption className="max-w-prose text-textSecondary">
                  {chapter.availabilityCaption}
                </Caption>
              ) : null}
            </div>
          ) : (
            <Caption className="max-w-prose text-textSecondary">
              {chapter.availabilityCaption ??
                "No standalone public URL: work shipped inside client or partner systems."}
            </Caption>
          )}
        </div>

        {chapter.chapterIllustration ? (
          <div className={caseStudyProductChapterPolicy.productChapterSectionTopClassName}>
            <CaseStudyProductChapterIllustration
              illustration={chapter.chapterIllustration}
            />
          </div>
        ) : null}

        {chapterShowsProductImpactSnapshot && productImpactSnapshotConfiguration ? (
          <div className={caseStudyProductChapterPolicy.productChapterSectionTopClassName}>
            <CaseStudyProductImpactSnapshot
              snapshot={productImpactSnapshotConfiguration}
            />
          </div>
        ) : null}

        <div className={caseStudyProductChapterPolicy.productChapterBodyStackClassName}>
          {chapter.introductionSections && chapter.introductionSections.length > 0 ? (
            <div
              className={
                caseStudyProductChapterPolicy.productChapterIntroductionOuterStackClassName
              }
            >
              {chapter.introductionSections.map((section, index) => (
                <CaseStudyProductChapterIntroductionSection
                  key={`${chapter.heading}-intro-${index}`}
                  section={section}
                />
              ))}
            </div>
          ) : null}
          {chapter.bodyParagraphs.map((paragraph, index) => (
            <BodyText
              key={`${chapter.heading}-body-${index}`}
              className="text-textPrimary"
            >
              <EmphasizedFigures text={paragraph} />
            </BodyText>
          ))}
        </div>

        {chapter.impactBullets.length > 0 || chapter.skills.length > 0 ? (
          <div className={caseStudyProductChapterPolicy.productChapterFootClassName}>
            {chapter.impactBullets.length > 0 ? (
              <div>
                <h4 className={caseStudyProductChapterPolicy.productChapterImpactHeadingClassName}>
                  <AccentIcon icon={LuTarget} size={16} />
                  Impact
                </h4>
                <ul className={caseStudyProductChapterPolicy.productChapterImpactListClassName}>
                  {chapter.impactBullets.map((bullet, index) => (
                    <li
                      key={`${chapter.heading}-impact-${index}`}
                      className={caseStudyProductChapterPolicy.productChapterImpactItemClassName}
                    >
                      <AccentIcon
                        icon={LuCheck}
                        size={16}
                        className={caseStudyProductChapterPolicy.productChapterImpactIconClassName}
                      />
                      <span>
                        <EmphasizedFigures text={bullet} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {chapter.skills.length > 0 ? (
              <ul
                aria-label="Skills"
                className={caseStudyProductChapterPolicy.productChapterSkillsListClassName}
              >
                {chapter.skills.map((skill, index) => (
                  <li
                    data-chip
                    key={`${chapter.heading}-skill-${index}`}
                    className={chipPolicy.neutralClassName}
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
