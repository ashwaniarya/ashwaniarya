import type { PulseboardCaseStudyConfiguration } from "@/app/config/portfolioPulseboardCaseStudyConfiguration";
import { pulseboardCaseStudyPagePolicy } from "@/app/constants/policy";

import { PanelCard } from "../CaseStudyCards";
import { PulseboardChipList } from "./PulseboardChipList";

export type PulseboardPerformanceBreakdownProps = Readonly<{
  performance: PulseboardCaseStudyConfiguration["performance"];
}>;

export function PulseboardPerformanceBreakdown({ performance }: PulseboardPerformanceBreakdownProps) {
  const { virtualizedTable, bundleBudgets } = performance;

  return (
    <div className={pulseboardCaseStudyPagePolicy.performanceCardsStackClassName}>
      <PanelCard
        title={virtualizedTable.title}
        externalLink={{ label: virtualizedTable.benchmarkLinkLabel, href: virtualizedTable.benchmarkHref }}
      >
        {virtualizedTable.summaryLine}
      </PanelCard>
      <PanelCard title={bundleBudgets.title} note={bundleBudgets.shellNote}>
        {bundleBudgets.summaryLine}
      </PanelCard>
      <PulseboardChipList
        chipLabels={performance.renderingPractices}
        ariaLabel={performance.renderingPracticesAriaLabel}
      />
    </div>
  );
}
