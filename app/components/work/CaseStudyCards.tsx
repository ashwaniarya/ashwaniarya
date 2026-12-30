import type { ReactNode } from "react";
import type { IconType } from "react-icons";
import { TbArrowUpRight } from "react-icons/tb";

import { Card } from "@/app/components/content/Card";
import { AccentIcon } from "@/app/components/layout/AccentIcon";
import { Caption, Heading } from "@/design-system/tokens/Typography";

import { ExternalTextLink } from "./ExternalTextLink";

const cardPaddingClassName = "h-full p-4! sm:p-5!";

export type MetricCardProps = Readonly<{
  icon: IconType;
  label: string;
  value: string;
  context?: string;
}>;

export function MetricCard({ icon, label, value, context }: MetricCardProps) {
  const valueSizeClassName = /\d/.test(value)
    ? "text-[1.75rem] leading-[1.05] font-extrabold tracking-tight tabular-nums sm:text-[2.5rem]"
    : "text-h3 font-semibold";

  return (
    <Card className={cardPaddingClassName}>
      <div className="flex flex-col gap-1.5">
        <div className="flex min-w-0 items-center gap-1.5">
          <AccentIcon icon={icon} size={18} />
          <span className="min-w-0 text-caption font-bold uppercase tracking-kicker text-accentPrimary wrap-anywhere">
            {label}
          </span>
        </div>
        <div className="flex min-h-[1.875rem] items-end sm:min-h-[2.625rem]">
          <span className={`min-w-0 text-textPrimary wrap-anywhere ${valueSizeClassName}`}>{value}</span>
        </div>
        {context ? <Caption>{context}</Caption> : null}
      </div>
    </Card>
  );
}

export type FactCardProps = Readonly<{
  icon?: IconType;
  title: string;
  description: string;
}>;

export function FactCard({ icon, title, description }: FactCardProps) {
  return (
    <Card className={cardPaddingClassName}>
      <div className="flex flex-col gap-1">
        <div className="flex min-w-0 items-center gap-2">
          {icon ? <AccentIcon icon={icon} size={18} /> : null}
          <h3 className="min-w-0 text-small font-semibold text-textPrimary">{title}</h3>
        </div>
        <p className="text-small text-textSecondary">{description}</p>
      </div>
    </Card>
  );
}

export type PanelCardProps = Readonly<{
  title: string;
  children: ReactNode;
  externalLink?: Readonly<{ label: string; href: string }>;
  note?: string;
}>;

export function PanelCard({ title, children, externalLink, note }: PanelCardProps) {
  return (
    <Card className={cardPaddingClassName}>
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3">
          <Heading level="h3">{title}</Heading>
          {externalLink ? (
            <ExternalTextLink
              href={externalLink.href}
              isExternal
              className="inline-flex items-center gap-1 text-small"
            >
              {externalLink.label}
              <TbArrowUpRight aria-hidden className="h-4 w-4 shrink-0" />
            </ExternalTextLink>
          ) : null}
        </div>
        <div className="text-small text-textSecondary">{children}</div>
        {note ? <Caption>{note}</Caption> : null}
      </div>
    </Card>
  );
}
