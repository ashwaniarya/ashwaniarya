import { ProjectCard, type ProjectCardProps } from "@/app/components/content/ProjectCard";
import {
  homepageSelectedWorkSectionCopyConfiguration as copy,
  type SelectedWorkRecord,
  type SelectedWorkTilePreviewConfiguration,
} from "@/app/config/portfolioSelectedWorkConfiguration";

export type SelectedWorkTileProps = Readonly<{
  work: SelectedWorkRecord;
}>;

function toProjectCardMedia(tilePreview: SelectedWorkTilePreviewConfiguration): ProjectCardProps["media"] {
  if (tilePreview.previewKind === "code") {
    return { kind: "code", label: tilePreview.accessibilityLabel, lines: tilePreview.codeLines };
  }
  const { pngSrc, webpSrc, alt, width, height } = tilePreview;
  return { kind: "image", src: pngSrc, webpSrc, alt, width, height };
}

export function SelectedWorkTile({ work }: SelectedWorkTileProps) {
  const { caseStudyHref, sourceUrl } = work;

  return (
    <ProjectCard
      eyebrow={work.kicker}
      title={work.title}
      href={caseStudyHref ?? work.liveUrl}
      isExternal={!caseStudyHref}
      description={work.tagline}
      media={toProjectCardMedia(work.tilePreview)}
      chips={work.stackLabels}
      primaryActionLabel={caseStudyHref ? copy.caseStudyCueLabel : (work.cueLabel ?? copy.liveCueLabel)}
      secondaryActions={[
        ...(caseStudyHref ? [{ label: copy.liveLinkLabel, href: work.liveUrl }] : []),
        ...(sourceUrl ? [{ label: copy.sourceLinkLabel, href: sourceUrl }] : []),
      ]}
    />
  );
}
