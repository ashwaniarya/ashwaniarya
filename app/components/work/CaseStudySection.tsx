import type { ReactNode } from "react";

import { AccentIcon, resolveSectionTitleIcon } from "@/app/components/layout/AccentIcon";
import { Heading } from "@/design-system/tokens/Typography";

export type CaseStudySectionProps = Readonly<{
  title: string;
  titleId?: string;
  children: ReactNode;
}>;

export function CaseStudySection({ title, titleId, children }: CaseStudySectionProps) {
  return (
    <section aria-labelledby={titleId} className="space-y-5 mb-6">
      <div className="flex items-baseline gap-3">
        <AccentIcon icon={resolveSectionTitleIcon(title)} size={28} />
        <Heading level="h2" id={titleId} className="text-balance">
          {title}
        </Heading>
      </div>
      <div className="space-y-3">{children}</div>
    </section>
  );
}
