import type { IconType } from "react-icons";
import { LuFileText, LuTriangleAlert, LuUser, LuUsers } from "react-icons/lu";

export type AccentIconProps = Readonly<{
  icon: IconType;
  size?: number;
  className?: string;
}>;

export function AccentIcon({ icon: Icon, size = 20, className = "" }: AccentIconProps) {
  return <Icon aria-hidden size={size} className={`shrink-0 text-accentPrimary ${className}`.trim()} />;
}

const sectionTitleIcons: Readonly<Record<string, IconType>> = {
  Overview: LuUsers,
  Problem: LuTriangleAlert,
  "My role": LuUser,
};

export function resolveSectionTitleIcon(sectionTitle: string): IconType {
  return sectionTitleIcons[sectionTitle] ?? LuFileText;
}
