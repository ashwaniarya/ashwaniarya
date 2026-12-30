import type { IconType } from "react-icons";

import type { PulseboardFactCardRecord } from "@/app/config/portfolioPulseboardCaseStudyConfiguration";

import { FactCard } from "../CaseStudyCards";

export type PulseboardFactCardGridProps<FactCardRecord extends PulseboardFactCardRecord> = Readonly<{
  factCards: readonly FactCardRecord[];
  listClassName: string;
  resolveFactCardIcon?: (factCard: FactCardRecord) => IconType;
}>;

export function PulseboardFactCardGrid<FactCardRecord extends PulseboardFactCardRecord>({
  factCards,
  listClassName,
  resolveFactCardIcon,
}: PulseboardFactCardGridProps<FactCardRecord>) {
  return (
    <ul className={listClassName}>
      {factCards.map((factCard) => (
        <li key={`${factCard.title}: ${factCard.description}`} className="min-w-0">
          <FactCard
            icon={resolveFactCardIcon?.(factCard)}
            title={factCard.title}
            description={factCard.description}
          />
        </li>
      ))}
    </ul>
  );
}
