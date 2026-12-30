import { Fragment, type ReactNode } from "react";

import { Card } from "@/app/components/content/Card";
import { AccentIcon, resolveSectionTitleIcon } from "@/app/components/layout/AccentIcon";
import { ExternalTextLink } from "@/app/components/work/ExternalTextLink";
import { getAllCaseStudies } from "@/app/config/portfolioCaseStudiesConfiguration";
import { pulseboardCaseStudyConfiguration } from "@/app/config/portfolioPulseboardCaseStudyConfiguration";
import { getAllSelectedWork } from "@/app/config/portfolioSelectedWorkConfiguration";
import { meshEditorialSurfacePolicy } from "@/app/constants/policy";
import { BodyText, Heading } from "@/design-system/tokens/Typography";

const [getbujoCaseStudy, aiclicksCaseStudy] = getAllCaseStudies();
const [bulkWorkflowsChapter, , dataExplorerChapter] = aiclicksCaseStudy.productChapters;
const [, , chromeExtensionChapter] = getbujoCaseStudy.productChapters;
const [cardProject] = getAllSelectedWork();
const [storybookLink] = pulseboardCaseStudyConfiguration.links.secondaryLinks;

const [comparisonParagraph] = aiclicksCaseStudy.engagementOverviewParagraphs;
const firstSentenceEndIndex = comparisonParagraph.indexOf(". ") + 1;
const pullLine = bulkWorkflowsChapter.bodyParagraphs[2];

const overviewSectionTitle = "Engagement overview";
const overviewFacts = [
  { value: "Apr to Oct 2026", label: "Period of the work" },
  { value: "5", label: "Repositories I committed to" },
  { value: "6", label: "Platforms covered" },
  { value: "90% to 98%", label: "Mention detection accuracy" },
];

const inlineMarkupByPhrase: Record<string, ReactNode> = {
  fetch: (
    <code className="rounded-sm bg-surfaceElevated px-1 py-0.5 font-mono text-[0.9em] text-textPrimary">
      fetch
    </code>
  ),
  "MSW service worker": (
    <strong className="font-semibold text-textPrimary">MSW service worker</strong>
  ),
  Storybook: (
    <ExternalTextLink href={storybookLink.href} isExternal className="underline">
      Storybook
    </ExternalTextLink>
  ),
};

function ParagraphSpecimen({
  name,
  specification,
  children,
}: Readonly<{ name: string; specification: string; children: ReactNode }>) {
  return (
    <div className="space-y-3 border-t border-borderDefault pt-6">
      <p className="text-small font-medium text-textPrimary">{name}</p>
      {children}
      <code className="block font-mono text-caption text-textSecondary">{specification}</code>
    </div>
  );
}

function OverviewPanel({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <div
      className={`rounded-shell border border-borderDefault bg-surface ${meshEditorialSurfacePolicy.caseStudyPaddingClassName}`}
    >
      {children}
    </div>
  );
}

function OverviewHeading() {
  return (
    <div className="flex items-baseline gap-3">
      <AccentIcon icon={resolveSectionTitleIcon(overviewSectionTitle)} size={28} />
      <p className="text-balance text-h2 font-semibold tracking-[-0.01em] text-textPrimary">
        {overviewSectionTitle}
      </p>
    </div>
  );
}

function OverviewParagraphs({ textSizeClassName }: Readonly<{ textSizeClassName: string }>) {
  return (
    <div className={`prose-rhythm text-textSecondary ${textSizeClassName}`}>
      {aiclicksCaseStudy.engagementOverviewParagraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  );
}

export function ParagraphSpecimens() {
  return (
    <div className="space-y-16">
      <div className="space-y-8">
        <Heading level="h3">Section layouts</Heading>
        <ParagraphSpecimen
          name="L1 Full width"
          specification="18px / 1.7 / full panel width / 400 / textSecondary, gap 20px"
        >
          <OverviewPanel>
            <div className="space-y-5">
              <OverviewHeading />
              <OverviewParagraphs textSizeClassName="text-[1.125rem]/[1.7]" />
            </div>
          </OverviewPanel>
        </ParagraphSpecimen>
        <ParagraphSpecimen
          name="L2 Full width, larger text"
          specification="20px / 1.6 / full panel width / 400 / textSecondary, gap 20px"
        >
          <OverviewPanel>
            <div className="space-y-5">
              <OverviewHeading />
              <OverviewParagraphs textSizeClassName="text-[1.25rem]/[1.6]" />
            </div>
          </OverviewPanel>
        </ParagraphSpecimen>
        <ParagraphSpecimen
          name="L3 Heading left, text right"
          specification="18px / 1.7 / about 2/3 of the panel, stacked below 1024px / 400 / textSecondary, gap 20px"
        >
          <OverviewPanel>
            <div className="grid gap-5 lg:grid-cols-[1fr_2fr] lg:gap-10">
              <OverviewHeading />
              <OverviewParagraphs textSizeClassName="text-[1.125rem]/[1.7]" />
            </div>
          </OverviewPanel>
        </ParagraphSpecimen>
        <ParagraphSpecimen
          name="L4 Text left, facts right"
          specification="18px / 1.7 / about 2/3 of the panel, stacked below 1024px / 400 / textSecondary, gap 20px; facts 28px / 1.2 / 600 / textPrimary over 14px / 1.55 / 400 / textSecondary"
        >
          <OverviewPanel>
            <div className="space-y-5">
              <OverviewHeading />
              <div className="grid gap-8 lg:grid-cols-[2fr_1fr] lg:gap-10">
                <OverviewParagraphs textSizeClassName="text-[1.125rem]/[1.7]" />
                <dl className="flex flex-col divide-y divide-borderDefault">
                  {overviewFacts.map((fact) => (
                    <div
                      key={fact.label}
                      className="flex grow flex-col-reverse justify-end gap-1 py-4 first:pt-0 last:pb-0"
                    >
                      <dt className="text-small text-textSecondary">{fact.label}</dt>
                      <dd className="text-[1.75rem]/[1.2] font-semibold text-textPrimary">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </OverviewPanel>
        </ParagraphSpecimen>
      </div>

      <div className="space-y-8">
        <Heading level="h3">One paragraph, six ways</Heading>
        <ParagraphSpecimen
          name="P1 Current"
          specification="17px / 1.65 / 400 / textSecondary"
        >
          <BodyText className="text-textSecondary">{comparisonParagraph}</BodyText>
        </ParagraphSpecimen>
        <ParagraphSpecimen
          name="P2 Compact"
          specification="16px / 1.5 / 400 / textSecondary"
        >
          <p className="text-[1rem]/[1.5] text-textSecondary">{comparisonParagraph}</p>
        </ParagraphSpecimen>
        <ParagraphSpecimen
          name="P3 Open"
          specification="18px / 1.75 / 400 / textPrimary"
        >
          <p className="text-[1.125rem]/[1.75] text-textPrimary">
            {comparisonParagraph}
          </p>
        </ParagraphSpecimen>
        <ParagraphSpecimen
          name="P4 Large and light"
          specification="22px / 1.5 / 400 (no lighter weight is loaded) / textPrimary"
        >
          <p className="text-[1.375rem]/[1.5] text-textPrimary">
            {comparisonParagraph}
          </p>
        </ParagraphSpecimen>
        <ParagraphSpecimen
          name="P5 Strong opening"
          specification="17px / 1.65 / 600 then 400 / textPrimary then textSecondary"
        >
          <p className="text-body text-textSecondary">
            <strong className="font-semibold text-textPrimary">
              {comparisonParagraph.slice(0, firstSentenceEndIndex)}
            </strong>
            {comparisonParagraph.slice(firstSentenceEndIndex)}
          </p>
        </ParagraphSpecimen>
        <ParagraphSpecimen
          name="P6 Left rule"
          specification="16px / 1.65 / 400 / textSecondary, rule borderDefault"
        >
          <p className="border-l border-borderDefault pl-5 text-[1rem]/[1.65] text-textSecondary">
            {comparisonParagraph}
          </p>
        </ParagraphSpecimen>
      </div>

      <div className="space-y-8">
        <Heading level="h3">Paragraphs by job</Heading>
        <ParagraphSpecimen
          name="J1 Intro under a page title"
          specification="20px / 1.55 / 400 / textSecondary"
        >
          <p className="text-h1 font-semibold tracking-[-0.02em] text-textPrimary">
            {pulseboardCaseStudyConfiguration.header.title}
          </p>
          <p className="text-[1.25rem]/[1.55] text-textSecondary">
            {pulseboardCaseStudyConfiguration.header.tagline}
          </p>
        </ParagraphSpecimen>
        <ParagraphSpecimen
          name="J2 Two body paragraphs"
          specification="17px / 1.65 / 400 / textSecondary, gap 20px"
        >
          <div className="prose-rhythm">
            {chromeExtensionChapter.bodyParagraphs.map((paragraph) => (
              <BodyText key={paragraph} className="text-textSecondary">
                {paragraph}
              </BodyText>
            ))}
          </div>
        </ParagraphSpecimen>
        <ParagraphSpecimen
          name="J3 Card description"
          specification="14px / 1.55 / card max 24rem / 400 / textSecondary"
        >
          <Card className="max-w-sm">
            <p className="text-body font-semibold text-textPrimary">{cardProject.title}</p>
            <p className="mt-2 text-small text-textSecondary">{cardProject.summary}</p>
          </Card>
        </ParagraphSpecimen>
        <ParagraphSpecimen
          name="J4 Link, bold and code"
          specification="17px, code 0.9em / 1.65 / 400, bold 600, link 500 / textSecondary, bold and code textPrimary, link accentPrimary underlined"
        >
          <p className="text-body text-textSecondary">
            {pulseboardCaseStudyConfiguration.architecture.introParagraph
              .split(/(fetch|MSW service worker|Storybook)/)
              .map((phrase, index) => (
                <Fragment key={index}>{inlineMarkupByPhrase[phrase] ?? phrase}</Fragment>
              ))}
          </p>
        </ParagraphSpecimen>
        <ParagraphSpecimen
          name="J5 Pull line"
          specification="28px / 1.3 / 600 / textPrimary"
        >
          <p className="text-[1.75rem]/[1.3] font-semibold text-textPrimary">
            {pullLine}
          </p>
        </ParagraphSpecimen>
        <ParagraphSpecimen
          name="J6 Note or caption"
          specification="14px / 1.55 / 400 / textMuted"
        >
          <p className="text-small text-textMuted">
            {dataExplorerChapter.availabilityCaption}
          </p>
        </ParagraphSpecimen>
      </div>
    </div>
  );
}
