import type { IconType } from "react-icons";
import { LuActivity, LuFlaskConical, LuTable, LuWorkflow } from "react-icons/lu";
import {
  TbAlertTriangle,
  TbBook,
  TbBrandGithub,
  TbChartLine,
  TbComponents,
  TbContrast,
  TbCube,
  TbExternalLink,
  TbEye,
  TbNumbers,
  TbPaletteOff,
  TbSunMoon,
  TbTable,
  TbTestPipe,
} from "react-icons/tb";

import type {
  PulseboardCaseStudyLinkKey,
  PulseboardDesignSystemRuleKey,
  PulseboardGlanceMetricKey,
} from "@/app/config/portfolioPulseboardCaseStudyConfiguration";

const pulseboardCaseStudyLinkIconByKey: Readonly<Record<PulseboardCaseStudyLinkKey, IconType>> = {
  liveApp: TbExternalLink,
  storybook: TbBook,
  source: TbBrandGithub,
  failureDemo: TbAlertTriangle,
  benchmark: TbTable,
};

const pulseboardDesignSystemRuleIconByKey: Readonly<
  Record<PulseboardDesignSystemRuleKey, IconType>
> = {
  semanticTokensOnly: TbPaletteOff,
  contrastPairsTested: TbContrast,
  chartHuesChecked: TbEye,
  storiesAreTests: TbTestPipe,
  themeBeforePaint: TbSunMoon,
  tabularNumbers: TbNumbers,
  prunedComponentSet: TbComponents,
  chartsOnCurrentColor: TbChartLine,
};

const pulseboardGlanceMetricIconByKey: Readonly<Record<PulseboardGlanceMetricKey, IconType>> = {
  table: LuTable,
  frames: LuActivity,
  tests: LuFlaskConical,
  continuousIntegration: LuWorkflow,
};

export function resolvePulseboardGlanceMetricIcon(metricKey: PulseboardGlanceMetricKey): IconType {
  return pulseboardGlanceMetricIconByKey[metricKey];
}

export function resolvePulseboardCaseStudyLinkIcon(linkKey: PulseboardCaseStudyLinkKey): IconType {
  return pulseboardCaseStudyLinkIconByKey[linkKey] ?? TbExternalLink;
}

export function resolvePulseboardDesignSystemRuleIcon(
  ruleKey: PulseboardDesignSystemRuleKey,
): IconType {
  return pulseboardDesignSystemRuleIconByKey[ruleKey] ?? TbCube;
}
