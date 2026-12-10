import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { chipPolicy, projectCardPolicy } from "@/app/constants/policy";

import { ProjectCard, type ProjectCardProps } from "./ProjectCard";

const baseProps: ProjectCardProps = {
  eyebrow: "Dashboard and design system",
  title: "Pulseboard",
  href: "/work/pulseboard",
  description: "Clinic analytics with a token-based design system.",
  chips: ["React 19", "Tailwind 4", "Storybook", "Cypress", "Vitest"],
  primaryActionLabel: "Case study",
};

const renderProjectCard = (overrides: Partial<ProjectCardProps> = {}) =>
  renderToStaticMarkup(<ProjectCard {...baseProps} {...overrides} />);

const collectAnchors = (markup: string) =>
  Array.from(markup.matchAll(/<a\s([^>]*)>([\s\S]*?)<\/a>/g), ([, attributes, content]) => ({ attributes, content }));

describe("ProjectCard", () => {
  it("links the title in the same tab by default", () => {
    const [titleAnchor] = collectAnchors(renderProjectCard());
    expect(titleAnchor.attributes).toContain('href="/work/pulseboard"');
    expect(titleAnchor.attributes).toContain("project-card-primary-link");
    expect(titleAnchor.attributes).not.toContain("target=");
    expect(titleAnchor.content).toBe("Pulseboard");
  });

  it("opens an external title link in a new tab", () => {
    const [titleAnchor] = collectAnchors(renderProjectCard({ href: "https://example.com", isExternal: true }));
    expect(titleAnchor.attributes).toContain('target="_blank"');
    expect(titleAnchor.attributes).toContain('rel="noopener noreferrer"');
  });

  it("renders the title as h3 unless a heading level is given", () => {
    expect(renderProjectCard()).toMatch(/<h3 [^>]*><a /);
    expect(renderProjectCard({ headingLevel: "h2" })).toMatch(/<h2 [^>]*><a /);
  });

  it("renders every chip and leaves one-row overflow to CSS, with no +N chip", () => {
    const markup = renderProjectCard();
    for (const chip of baseProps.chips) expect(markup).toContain(`>${chip}</li>`);
    expect(markup).not.toMatch(/>\+\d/);
    expect(projectCardPolicy.chipClassName).toContain(chipPolicy.neutralClassName);
    expect(projectCardPolicy.chipListClassName).toMatch(/max-h-\S+ .*overflow-hidden/);
  });

  it("shows the primary action as a decorative cue, not a second link", () => {
    const markup = renderProjectCard();
    expect(markup).toMatch(/<span aria-hidden="true"[^>]*>Case study<svg/);
    expect(collectAnchors(markup)).toHaveLength(1);
  });

  it("renders secondary actions as new-tab links", () => {
    const secondaryActions = [
      { label: "Live", href: "https://pulseboard.example.com" },
      { label: "Source", href: "https://github.com/example/pulseboard" },
    ];
    const [, ...secondaryAnchors] = collectAnchors(renderProjectCard({ secondaryActions }));
    expect(secondaryAnchors.map((anchor) => anchor.content)).toEqual(["Live", "Source"]);
    for (const anchor of secondaryAnchors) expect(anchor.attributes).toContain('target="_blank"');
  });

  it("omits the media frame when there is no media", () => {
    expect(renderProjectCard()).not.toContain("<figure");
  });

  it("renders an image with an optional webp source", () => {
    const markup = renderProjectCard({
      media: { kind: "image", src: "/shot.png", webpSrc: "/shot.webp", alt: "Overview", width: 1200, height: 750 },
    });
    expect(markup).toContain('srcSet="/shot.webp"');
    expect(markup).toMatch(/<img [^>]*alt="Overview"/);
  });

  it("renders code media as one non-wrapping line per entry, comments muted", () => {
    const markup = renderProjectCard({
      media: { kind: "code", label: "Agent dev tools", lines: ["// grok-web-sdk", 'tools: ["grok.chat"]'] },
    });
    expect(markup).toContain('role="img" aria-label="Agent dev tools"');
    expect(markup).not.toContain("<img");
    const lineSpans = Array.from(markup.matchAll(/<span class="([^"]*)">([^<]*)<\/span>/g));
    expect(lineSpans.map(([, , text]) => text)).toEqual(["// grok-web-sdk", "tools: [&quot;grok.chat&quot;]"]);
    for (const [, className] of lineSpans) expect(className).toContain("whitespace-pre");
    expect(lineSpans[0][1]).toContain(projectCardPolicy.codeCommentLineClassName);
    expect(lineSpans[1][1]).not.toContain(projectCardPolicy.codeCommentLineClassName);
  });

  it("sizes itself from its own container and reuses the surface card", () => {
    const markup = renderProjectCard();
    expect(markup).toMatch(/^<div class="@container\/project-card /);
    expect(markup).toContain("surface-card");
    expect(projectCardPolicy.mediaFrameClassName).toContain("@min-[540px]/project-card:w-[46%]");
    expect(projectCardPolicy.titleClassName).toContain("@min-[320px]/project-card:");
  });
});
