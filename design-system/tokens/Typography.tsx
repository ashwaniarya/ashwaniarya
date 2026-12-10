import type { ReactNode } from "react";

const headingLevelClasses = {
  h1: "text-h1 font-semibold tracking-[-0.02em] text-textPrimary",
  h2: "text-h2 font-semibold tracking-[-0.01em] text-textPrimary",
  h3: "text-h3 font-semibold text-textPrimary",
  h4: "text-h3 font-semibold text-textPrimary",
} as const;

const bodySizeClasses = {
  sm: "text-small text-textPrimary",
  base: "text-body text-textPrimary",
} as const;

export type HeadingLevel = keyof typeof headingLevelClasses;
export type BodySize = keyof typeof bodySizeClasses;

export type HeadingProps = Readonly<{
  level: HeadingLevel;
  children: ReactNode;
  className?: string;
  id?: string;
}>;

export function Heading({ level, children, className = "", id }: HeadingProps) {
  const Tag = level;
  const classes = headingLevelClasses[level];
  return (
    <Tag className={`${classes} ${className}`.trim()} id={id}>
      {children}
    </Tag>
  );
}

export type BodyTextProps = Readonly<{
  size?: BodySize;
  children: ReactNode;
  className?: string;
}>;

export function BodyText({ size = "base", children, className = "" }: BodyTextProps) {
  const classes = bodySizeClasses[size];
  return <p className={`${classes} ${className}`.trim()}>{children}</p>;
}

export type CaptionProps = Readonly<{
  children: ReactNode;
  className?: string;
}>;

export function Caption({ children, className = "" }: CaptionProps) {
  return (
    <span className={`text-caption text-textSecondary ${className}`.trim()}>
      {children}
    </span>
  );
}

export type LabelProps = Readonly<{
  children: ReactNode;
  className?: string;
}>;

export function Label({ children, className = "" }: LabelProps) {
  return (
    <span className={`text-small font-medium text-textPrimary ${className}`.trim()}>
      {children}
    </span>
  );
}

/** Primary site navigation labels inside anchors — color comes from the parent link. */
export type NavigationLabelProps = Readonly<{
  children: ReactNode;
  className?: string;
}>;

export function NavigationLabel({ children, className = "" }: NavigationLabelProps) {
  return (
    <span
      className={`text-caption font-semibold uppercase tracking-kicker text-inherit sm:text-small ${className}`.trim()}
    >
      {children}
    </span>
  );
}
