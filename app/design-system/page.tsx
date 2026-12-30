import type { Metadata } from "next";

import { Card } from "@/app/components/content/Card";
import { PageLayout } from "@/app/components/layout/PageLayout";
import { InteractiveLink } from "@/app/components/content/InteractiveLink";
import {
  designSystemButton3DVariants,
  designSystemColorTokens,
  designSystemRadiusTokens,
  designSystemShadowTokens,
  designSystemSpacingTokens,
  designSystemTypographyTokens,
} from "@/app/config/designSystemConfiguration";
import { BodyText, Heading } from "@/design-system/tokens/Typography";

import { CaseStudyCardSpecimens } from "./CaseStudyCardSpecimens";
import { ParagraphSpecimens } from "./ParagraphSpecimens";

function ColorSwatch({
  name,
  variable,
  tailwindClass,
}: Readonly<{ name: string; variable: string; tailwindClass: string }>) {
  const isDarkToken = name.includes("Text") || name.includes("Accent");
  return (
    <div className="flex flex-col gap-2">
      <div
        className={`flex h-16 items-center justify-center rounded-md border border-borderDefault ${tailwindClass}`}
      >
        <span
          className={`text-small font-medium ${isDarkToken ? "text-white" : "text-textPrimary"}`}
        >
          Aa
        </span>
      </div>
      <div className="space-y-0.5">
        <p className="text-small font-medium text-textPrimary">{name}</p>
        <code className="block truncate text-caption text-textSecondary">{variable}</code>
        <code className="block truncate text-caption text-textSecondary">
          {tailwindClass}
        </code>
      </div>
    </div>
  );
}

function TypographySample({
  name,
  tailwindClass,
  sampleText,
}: Readonly<{ name: string; tailwindClass: string; sampleText: string }>) {
  return (
    <div className="space-y-1">
      <p className="text-caption text-textSecondary">{name}</p>
      <p className={`text-textPrimary ${tailwindClass}`}>{sampleText}</p>
      <code className="block truncate text-caption text-textSecondary">
        {tailwindClass}
      </code>
    </div>
  );
}

function SpacingBlock({
  name,
  value,
  tailwindClass,
}: Readonly<{ name: string; value: string; tailwindClass: string }>) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className={`min-h-4 rounded-sm bg-accentPrimary/20 ${tailwindClass}`}
        aria-hidden
      />
      <div className="text-center">
        <p className="text-small font-medium text-textPrimary">{name}</p>
        <p className="text-caption text-textSecondary">{value}</p>
        <code className="block truncate text-caption text-textSecondary">
          {tailwindClass}
        </code>
      </div>
    </div>
  );
}

function RadiusSample({
  name,
  variable,
  tailwindClass,
}: Readonly<{ name: string; variable: string; tailwindClass: string }>) {
  return (
    <div className="flex flex-col gap-2">
      <div
        className={`h-16 bg-accentPrimary/30 border border-borderDefault ${tailwindClass}`}
        aria-hidden
      />
      <div className="space-y-0.5">
        <p className="text-small font-medium text-textPrimary">{name}</p>
        <code className="block truncate text-caption text-textSecondary">{variable}</code>
        <code className="block truncate text-caption text-textSecondary">{tailwindClass}</code>
      </div>
    </div>
  );
}

function ShadowSample({
  name,
  variable,
  tailwindClass,
}: Readonly<{ name: string; variable: string; tailwindClass: string }>) {
  return (
    <div className="flex flex-col gap-2">
      <div
        className={`h-16 rounded-md bg-backgroundPage border border-borderDefault ${tailwindClass}`}
        aria-hidden
      />
      <div className="space-y-0.5">
        <p className="text-small font-medium text-textPrimary">{name}</p>
        <code className="block truncate text-caption text-textSecondary">{variable}</code>
        <code className="block truncate text-caption text-textSecondary">
          {tailwindClass}
        </code>
      </div>
    </div>
  );
}

/**
 * Internal token reference. Kept out of the index so it cannot compete with the
 * homepage, which it would otherwise duplicate the title of.
 */
export const metadata: Metadata = {
  title: "Design System",
  robots: { index: false, follow: false },
};

export default function DesignSystemPage() {
  return (
    <PageLayout>
      <div className="space-y-16">
        <header className="space-y-2">
          <Heading level="h1">Design System</Heading>
          <p className="text-body text-textSecondary">
            Token-based design system for the personal website. All values are
            defined in CSS variables and mapped to Tailwind utilities.
          </p>
        </header>

        <section className="space-y-6" aria-labelledby="colors-heading">
          <Heading level="h2" id="colors-heading">
            Colors
          </Heading>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4">
            {designSystemColorTokens.map((token) => (
              <ColorSwatch
                key={token.variable}
                name={token.name}
                variable={token.variable}
                tailwindClass={token.tailwindClass}
              />
            ))}
          </div>
        </section>

        <section className="space-y-6" aria-labelledby="typography-heading">
          <Heading level="h2" id="typography-heading">
            Typography
          </Heading>
          <div className="grid gap-8 sm:grid-cols-2">
            {designSystemTypographyTokens.map((token) => (
              <TypographySample
                key={token.name}
                name={token.name}
                tailwindClass={token.tailwindClass}
                sampleText={token.sampleText}
              />
            ))}
          </div>
        </section>

        <section className="space-y-6" aria-labelledby="paragraphs-heading">
          <Heading level="h2" id="paragraphs-heading">
            Paragraphs
          </Heading>
          <ParagraphSpecimens />
        </section>

        <section className="space-y-6" aria-labelledby="spacing-heading">
          <Heading level="h2" id="spacing-heading">
            Spacing
          </Heading>
          <div className="flex flex-wrap gap-8">
            {designSystemSpacingTokens.map((token) => (
              <SpacingBlock
                key={token.name}
                name={token.name}
                value={token.value}
                tailwindClass={token.tailwindClass}
              />
            ))}
          </div>
        </section>

        <section className="space-y-6" aria-labelledby="radius-heading">
          <Heading level="h2" id="radius-heading">
            Border Radius
          </Heading>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {designSystemRadiusTokens.map((token) => (
              <RadiusSample
                key={token.variable}
                name={token.name}
                variable={token.variable}
                tailwindClass={token.tailwindClass}
              />
            ))}
          </div>
        </section>

        <section className="space-y-6" aria-labelledby="shadows-heading">
          <Heading level="h2" id="shadows-heading">
            Shadows
          </Heading>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {designSystemShadowTokens.map((token) => (
              <ShadowSample
                key={token.variable}
                name={token.name}
                variable={token.variable}
                tailwindClass={token.tailwindClass}
              />
            ))}
          </div>
        </section>

        <section className="space-y-6" aria-labelledby="components-heading">
          <Heading level="h2" id="components-heading">
            Components
          </Heading>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <p className="text-small font-medium text-textPrimary">Card (static)</p>
              <Card>
                <Heading level="h3">Project title</Heading>
                <BodyText size="sm" className="mt-2">
                  Short description inside a non-interactive card.
                </BodyText>
              </Card>
            </div>
            <div className="space-y-2">
              <p className="text-small font-medium text-textPrimary">Card (link)</p>
              <Card href="/work/example-case-study">
                <Heading level="h3">Example case study</Heading>
                <BodyText size="sm" className="mt-2">
                  Entire surface is a Next.js link with hover and focus styles.
                </BodyText>
              </Card>
            </div>
          </div>
        </section>

        <CaseStudyCardSpecimens />

        <section className="space-y-6" aria-labelledby="three-d-heading">
          <Heading level="h2" id="three-d-heading">
            3D Components
          </Heading>
          <p className="text-small text-textSecondary">
            <code>Button3D</code> variants. Canvas variants (primary, card, nav)
            render a WebGL motif from the shared scene behind a translucent
            surface; inline variants stay flat.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <div className="space-y-2">
              <p className="text-caption text-textSecondary">primary</p>
              <InteractiveLink variant="primary" href="#three-d-heading">
                Primary action
              </InteractiveLink>
            </div>
            <div className="space-y-2">
              <p className="text-caption text-textSecondary">nav</p>
              <InteractiveLink variant="nav" href="#three-d-heading">
                Nav item
              </InteractiveLink>
            </div>
            <div className="space-y-2">
              <p className="text-caption text-textSecondary">inlineLink</p>
              <InteractiveLink variant="inlineLink" href="#three-d-heading">
                Inline link
              </InteractiveLink>
            </div>
            <div className="space-y-2">
              <p className="text-caption text-textSecondary">externalLink</p>
              <InteractiveLink variant="externalLink" href="https://example.com" isExternal>
                External link
              </InteractiveLink>
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-caption text-textSecondary">card</p>
            <InteractiveLink variant="card" href="#three-d-heading" className="max-w-sm">
              <Heading level="h3">3D card</Heading>
              <BodyText size="sm" className="mt-2">
                Translucent surface with the shared-canvas motif behind the content.
              </BodyText>
            </InteractiveLink>
          </div>
          <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {designSystemButton3DVariants.map((entry) => (
              <li key={entry.variant} className="text-small text-textSecondary">
                <code className="text-textPrimary">{entry.variant}</code>
                {entry.hasCanvas ? " (3D)" : " (flat)"}: {entry.description}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </PageLayout>
  );
}
