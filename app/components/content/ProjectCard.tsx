import Image from "next/image";
import { TbArrowRight } from "react-icons/tb";

import { Card } from "@/app/components/content/Card";
import { InteractiveLink } from "@/app/components/content/InteractiveLink";
import { projectCardPolicy as policy } from "@/app/constants/policy";

export type ProjectCardImageMedia = Readonly<{
  kind: "image";
  src: string;
  webpSrc?: string;
  alt: string;
  width: number;
  height: number;
}>;

export type ProjectCardCodeMedia = Readonly<{
  kind: "code";
  label: string;
  lines: readonly string[];
}>;

export type ProjectCardProps = Readonly<{
  eyebrow: string;
  title: string;
  href: string;
  isExternal?: boolean;
  description: string;
  media?: ProjectCardImageMedia | ProjectCardCodeMedia;
  chips: readonly string[];
  primaryActionLabel: string;
  secondaryActions?: readonly Readonly<{ label: string; href: string }>[];
  headingLevel?: "h2" | "h3" | "h4";
}>;

function ProjectCardMedia({ media }: Readonly<{ media: ProjectCardImageMedia | ProjectCardCodeMedia }>) {
  if (media.kind === "code") {
    return (
      <figure className={policy.mediaFrameClassName}>
        <div className={policy.codePanelClassName} role="img" aria-label={media.label}>
          <code className="block">
            {media.lines.map((line, lineIndex) => (
              <span
                key={lineIndex}
                className={[policy.codeLineClassName, line.startsWith("//") ? policy.codeCommentLineClassName : ""]
                  .join(" ")
                  .trim()}
              >
                {line}
              </span>
            ))}
          </code>
        </div>
      </figure>
    );
  }

  return (
    <figure className={policy.mediaFrameClassName}>
      <picture>
        {media.webpSrc ? <source srcSet={media.webpSrc} type="image/webp" /> : null}
        <Image
          src={media.src}
          alt={media.alt}
          width={media.width}
          height={media.height}
          className={policy.mediaImageClassName}
          unoptimized
          loading="lazy"
        />
      </picture>
    </figure>
  );
}

export function ProjectCard({
  eyebrow,
  title,
  href,
  isExternal = false,
  description,
  media,
  chips,
  primaryActionLabel,
  secondaryActions = [],
  headingLevel: TitleTag = "h3",
}: ProjectCardProps) {
  return (
    <div className={policy.containerClassName}>
      <Card className={policy.cardClassName}>
        {media ? <ProjectCardMedia media={media} /> : null}
        <div className={policy.bodyClassName}>
          <p className={policy.eyebrowClassName}>{eyebrow}</p>
          <TitleTag className={policy.titleClassName}>
            <a
              href={href}
              className={policy.primaryLinkClassName}
              {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              {title}
            </a>
          </TitleTag>
          <p className={policy.descriptionClassName}>{description}</p>
          <ul className={policy.chipListClassName} aria-label={`${title} stack`}>
            {chips.map((chip) => (
              <li key={chip} className={policy.chipClassName}>
                {chip}
              </li>
            ))}
          </ul>
          <div className={policy.footerClassName}>
            <span aria-hidden="true" className={policy.primaryActionCueClassName}>
              {primaryActionLabel}
              <TbArrowRight className={policy.primaryActionCueIconClassName} />
            </span>
            {secondaryActions.length > 0 ? (
              <div className={policy.secondaryActionsClassName}>
                {secondaryActions.map((action) => (
                  <InteractiveLink
                    key={action.href}
                    variant="externalLink"
                    href={action.href}
                    isExternal
                    className={policy.secondaryActionLinkClassName}
                  >
                    {action.label}
                  </InteractiveLink>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </Card>
    </div>
  );
}
