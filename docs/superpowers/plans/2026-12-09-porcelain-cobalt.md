# Porcelain Cobalt Implementation Plan

📦 12 PRs across 5 phases (tokens 2, typography 2, components 4, hero 2, cleanup and release 2)

> **For agentic workers:** REQUIRED SUB-SKILL: use superpowers:subagent-driven-development or superpowers:executing-plans to run this plan task by task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Move the whole site to the Porcelain Cobalt light system: 9 color tokens, one font, one type scale, light 3D hero, guarded by a contrast unit test.

**Architecture:** Values live in `app/globals.css` (`:root` triplets, `@theme inline` text tokens), mapped in `tailwind.config.ts`. Class strings live in `app/constants/policy.ts`. `design-system/tokens/Typography.tsx` is the only text-style picker.

**Tech Stack:** Next.js 16.1, Tailwind v4 (`@config` plus `@theme inline`), Vitest 4, Testing Library, `next/font/google`.

**Spec:** `docs/superpowers/specs/2026-12-09-porcelain-cobalt-design.md` (section numbers below refer to it).

## Global Constraints

- Every PR targets `design/porcelain-cobalt`. Main gets ONE merge (PR 12) after the full visual pass, and only on the owner's OK (spec 7.9.1).
- Size: ~200 changed lines per PR, hard cap 400. Renames stay in their own PR (PR 1).
- CI is the Vercel build only. Each task runs its local commands before commit:
  - `npm test 2>&1 | grep -E 'FAIL|passed|failed' | tail -n 40`
  - `npm run lint`
  - `npm run build 2>&1 | tail -n 40`
- No copy, layout, DOM or breakpoint changes (spec 3). No new dependencies. No dark stage, no gradient text, no text alpha, no alias tokens (spec 4).
- Text tokens carry size and line-height only. Weight and tracking stay as classes in `Typography.tsx` (spec 7.9.4 settles the open choice in 7.6 and 8).
- Leave untouched: `app/opengraph-image.tsx`, video overlays (`bg-black/55`, `text-white`, `bg-black`), hero pill and name-chip font metrics (`narrowTagRowHeight = 44`).
- Vitest collects only `app/**/*.test.ts(x)` and `design-system/**/*.test.tsx`.

## Review Focus

- PR 1 must be zero-visual: every rename maps an alias to a token that holds the same value today.
- PR 2: the contrast test reads `globals.css`, never a copy of the palette.
- PR 7 and 8: the 11 to 12 px and 13 to 14 px bumps can overflow tiles and carousels at 375 px (spec 9).
- PR 10: dimmed card opacity. 0.12 may vanish on porcelain; 0.2 is the only allowed fallback (spec 7.4, 7.9.6).

## PR table

| # | Title | Scope | ~Lines | Depends on | Tests (tier) | Verify by |
|---|---|---|---|---|---|---|
| 1 | refactor(tokens): collapse alias color tokens | `globals.css`, `tailwind.config.ts`, `policy.ts`, components, `designSystemConfiguration.ts` | 160 | none | existing suite (unit) | `rg` alias names empty; 1280 screenshot unchanged |
| 2 | feat(tokens): porcelain palette, shadows, contrast test | `globals.css` `:root`, `tailwind.config.ts`, `app/config/colorContrast.test.ts`, config | 170 | 1 | contrast test (unit) | test green; negative case fires |
| 3 | feat(type): Plus Jakarta Sans only | `app/layout.tsx`, `globals.css`, `Typography.tsx`, `policy.ts`, `HeroSceneCard.module.css` | 50 | 2 | existing (unit) | `rg font-heading\|Lato` empty |
| 4 | feat(type): text scale tokens and Typography mapping | `globals.css` `@theme`, `Typography.tsx`, its tests | 150 | 3 | Heading classes (behavioural), nav label (unit) | h1 48/64 px computed |
| 5 | fix(color): alpha rules, solid titles, white panels | `policy.ts`, header, dialog | 120 | 2 | existing (unit) | alpha `rg` empty; `bg-clip-text` empty |
| 6 | feat(color): light background atmosphere | `globals.css`, `DriftingGlowBackground.tsx`, `MeshGlowBackdrop.tsx`, config | 80 | 2 | existing (unit) | `rg glowViolet\|glowCyan` empty |
| 7 | refactor(type): policy.ts sizes onto the scale | `app/constants/policy.ts` | 180 | 4 | existing (unit) | `rg` raw sizes in policy.ts empty; 375 no overflow |
| 8 | feat(type): component sizes and case-study scale | components, `globals.css` `case-study-reading` | 140 | 4 | existing (unit) | case-study body 17/28.05 px |
| 9 | feat(hero): light cards and system-4 accents | `HeroSceneCard.module.css`, `HeroSceneCard.tsx`, `portfolioHeroSceneConfiguration.ts` | 160 | 2, 3 | accent palette (unit), card var (unit) | posters accent-filled, white word |
| 10 | feat(hero): cobalt connectors, pills, porcelain scrim | `HeroScene.tsx`, `HeroScene.module.css`, `policy.ts` | 90 | 9 | connector color (behavioural) | focus state at 375 and 1280 |
| 11 | feat(design-system): 9 tokens and 6-step scale page | `designSystemConfiguration.ts`, `app/design-system/page.tsx` | 160 | 4, 6 | config lists (unit) | `/design-system` shows no removed names |
| 12 | release: merge design/porcelain-cobalt into main | none (merge commit) | 0 | 1-11 | full suite + section 10 (smoke) | owner OK after visual pass |

PR 5 and 6 can run in parallel after PR 2. PR 7 and 8 can run in parallel after PR 4.

---

## Phase 1: Tokens (prerequisite: none)

### Task 1: Collapse alias tokens (PR 1)

**Files:** Modify `app/globals.css`, `tailwind.config.ts`, `app/constants/policy.ts`, `app/config/designSystemConfiguration.ts`, every component `rg` finds.

**Interfaces:** Adds tailwind color `surface` holding today's `surfaceElevated` value. Removes `accentHighlight`, `surfaceMuted`, `borderMuted`.

- [ ] Add `--color-surface` to `:root` with today's `surfaceElevated` triplet; add `surface` to `tailwind.config.ts`.
- [ ] Rewrite per spec 7.1 collapse map: `accentHighlight` to `accentPrimary`; `accentSecondary` as text (`tileKickerClassName`, kicker ~policy.ts:375) to `accentPrimary`; `surfaceMuted` and panel `surfaceElevated` (policy.ts ~160, 170, 444, 452, 506) to `surface`; inset wells (`tileCodePreviewPanelClassName`, preview frame ~297, hero header strip, `.nameChip:hover`, `hover:bg-surface*`) to `surfaceElevated`; `borderMuted` to `borderDefault`.
- [ ] Delete the 3 old names from `globals.css`, `tailwind.config.ts`, `designSystemConfiguration.ts`.
- [ ] Run `rg -n "accentHighlight|surfaceMuted|borderMuted" app design-system tailwind.config.ts`; expect nothing.
- [ ] Run the 3 local commands; expect green.
- [ ] Screenshot `/` at 1280 before and after; expect no visible change.
- [ ] Commit `refactor(tokens): collapse alias color tokens`.

### Task 2: Palette values and contrast test (PR 2)

**Files:** Create `app/config/colorContrast.test.ts`. Modify `app/globals.css`, `tailwind.config.ts`, `app/config/designSystemConfiguration.ts`.

**Interfaces:**
```ts
function readRootColorTriplets(cssText: string): Map<string, [number, number, number]>
function contrastRatio(foreground: [number, number, number], background: [number, number, number]): number
```

- [ ] Write the test (spec 7.8): parse `--color-*: R G B` from `:root`; backgrounds `background-page`, `surface`, `surface-elevated`; floor 7 for `text-primary`, `text-secondary`; floor 4.5 for `text-muted`, `accent-primary`; failure message names pair and ratio; negative case `#777777` on white reports < 4.5.
- [ ] Run `npx vitest run app/config/colorContrast.test.ts`; expect FAIL (`text-muted` missing, dark palette).
- [ ] Set the 9 triplets from spec 7.1, add `--color-text-muted` and `textMuted`, set `color-scheme: light`, replace the 4 shadow tokens with spec 7.2.
- [ ] Update color entries in `designSystemConfiguration.ts` to the new values and add `surface`, `textMuted`.
- [ ] Run the test; expect PASS. Run `rg -n "color-scheme: dark|rgb\(0 0 0" app/globals.css`; expect nothing.
- [ ] Run the 3 local commands. Commit `feat(tokens): porcelain palette, shadows, contrast test`.

## Phase 2: Typography (prerequisite: Phase 1)

### Task 3: One font family (PR 3)

**Files:** Modify `app/layout.tsx`, `app/globals.css`, `design-system/tokens/Typography.tsx`, `app/constants/policy.ts` (`tileTitleClassName`), `HeroSceneCard.module.css` (`.posterWord`).

- [ ] Remove `Lato` and `--font-lato` from `layout.tsx`, `--font-heading` from `@theme inline`, all 7 `font-heading` classes; `.posterWord` uses `var(--font-sans)`.
- [ ] Trim Jakarta weights only if `rg` proves a weight unused; otherwise keep 400-800.
- [ ] Run `rg -n "font-heading|Lato|--font-lato" app design-system`; expect nothing. Run the 3 local commands. Commit.

### Task 4: Scale tokens and Typography mapping (PR 4)

**Files:** Modify `app/globals.css`, `design-system/tokens/Typography.tsx`, `design-system/tokens/Typography.navigationLabel.test.tsx`, callers of `BodyText size="lg"`. Create `design-system/tokens/Typography.heading.test.tsx`.

**Interfaces:** `@theme` tokens `--text-{h1,h2,h3,body,small,caption}` with `--text-*--line-height`, and `--tracking-kicker: 0.08em`. `BodySize` becomes `"sm" | "base"`.

- [ ] Write the behavioural test: `Heading level` h1/h2/h3/h4 render `text-h1`/`text-h2`/`text-h3`/`text-h3`. Update the nav label test to `text-caption font-semibold uppercase tracking-kicker sm:text-small`. Run `npx vitest run design-system/tokens`; expect FAIL.
- [ ] Add the 6 text tokens and `tracking-kicker` with spec 7.6 values.
- [ ] Map `headingLevelClasses`, `bodySizeClasses` (`sm` to `text-small`, `base` to `text-body`, delete `lg`), `Caption`, `NavigationLabel` per spec 7.6. Tracking and weight stay as classes.
- [ ] Move `size="lg"` callers to `base`; the stat value override becomes `sm:text-h3`.
- [ ] Run `npx vitest run design-system/tokens`; expect PASS. Run the 3 local commands. Commit.

## Phase 3: Components (prerequisite: Phase 2; PR 5 and 6 need only Phase 1)

### Task 5: Alpha rules, solid titles, white panels (PR 5)

**Files:** Modify `app/constants/policy.ts`, `app/components/layout/SiteHeader.tsx`, `app/components/homepage/ServiceInquiryDialog.tsx`.

- [ ] Text alpha (spec 7.1): `textPrimary/70|80` to `textSecondary`, `textSecondary/70` to `textMuted`, `accentSecondary/90` to `accentPrimary`, `accentPrimary/40` to `textMuted` if text.
- [ ] `borderDefault` alpha below `/70` becomes solid; accent borders keep alpha (spec 7.9.2). Header `border-black/10` to `borderDefault`; dialog `backdrop:bg-black/70` to `backdrop:bg-textPrimary/40`.
- [ ] `editorialGradientTitlePolicy.gradientTextClassName` becomes `text-textPrimary`; gradient bars stay `accentPrimary` to `accentSecondary` (spec 7.7).
- [ ] Panels on `bg-backgroundPage` (e.g. `projectSectionPolicy.panelBaseClassName`) become `bg-surface` (spec 7.9.3).
- [ ] Run `rg -n "text-(textPrimary|textSecondary|textMuted|accentPrimary|accentSecondary)/[0-9]" app design-system` and `rg -n "bg-clip-text" app`; expect nothing. Run the 3 local commands. Commit.

### Task 6: Light background atmosphere (PR 6)

**Files:** Modify `app/globals.css`, `app/components/layout/DriftingGlowBackground.tsx`, `app/components/layout/MeshGlowBackdrop.tsx`, `tailwind.config.ts`, `designSystemConfiguration.ts`.

- [ ] Recolor `.drifting-glow-*` per spec 7.3; mesh orbs `accentPrimary/8` and `accentSecondary/6` (wash alpha at most 0.08). DOM unchanged.
- [ ] Delete `glowViolet`, `glowCyan` everywhere. Run `rg -n "glowViolet|glowCyan" app design-system tailwind.config.ts`; expect nothing. Run the 3 local commands. Commit.

### Task 7: policy.ts sizes onto the scale (PR 7)

**Files:** Modify `app/constants/policy.ts` only (36 size lines, 10 `text-[11|13px]`).

- [ ] Apply the spec 7.6 mapping table, including `sm:`/`md:` prefixes (spec 7.9.5). Delete `leading-*` beside a size (keep `leading-none` on single-line icon boxes). Uppercase `tracking-[0.04|0.1|0.12|0.14em]` to `tracking-kicker`. Leave hero pill and name-chip classes alone.
- [ ] Run `rg -n "text-\[(11|13)px\]|text-(xs|sm|base|lg|xl|2xl|3xl|4xl)\b" app/constants/policy.ts`; expect nothing.
- [ ] Run the 3 local commands. Check `/` at 375 for chip and carousel overflow (`scrollWidth === innerWidth`). Commit.

### Task 8: Component sizes and case-study scale (PR 8)

**Files:** Modify `CaseStudyProductChapter.tsx`, `SiteFooter.tsx`, `SiteHeader.tsx`, `ServiceInquiryDialog.tsx`, `SelectedWorkTile.tsx`, `CustomApplicationCard.tsx`, `app/globals.css` (`@utility case-study-reading`).

- [ ] Same mapping as Task 7 for these files.
- [ ] In `case-study-reading`, delete the `p`, `li`, `.text-xs`, `h1`-`h3` size and line-height overrides; keep `max-width: 36rem`, paragraph spacing, 44 px link target.
- [ ] Run the 3 local commands. On `/work/pulseboard` at 375 and 1280, body `p` computes 17px / 28.05px and h1 48/64 px. Commit.

## Phase 4: Hero scene (prerequisite: Phase 1 and Task 3)

### Task 9: Light cards and system-4 accents (PR 9)

**Files:** Modify `HeroSceneCard.module.css`, `HeroSceneCard.tsx`, `app/config/portfolioHeroSceneConfiguration.ts`, `portfolioHeroSceneConfiguration.test.ts`.

**Interfaces:** hero card config type loses `posterBackgroundColor`.

- [ ] Add unit test: every `accentColor` is in `{#6B3FD0, #00776A, #B3125F, #0B4FD6}`, each used 3 times, no two neighbours in config order equal. Run `npx vitest run app/config/portfolioHeroSceneConfiguration.test.ts`; expect FAIL.
- [ ] Set the 12 accents from the spec 7.4 table. Expect PASS.
- [ ] `.face`: `surface` fill, `borderDefault` border, `var(--shadow-lg)`; header strip `surfaceElevated`. Posters fill `var(--card-accent)`, word and rule `#FFFFFF`. Delete `posterBackgroundColor` (type, 2 entries, `HeroSceneCard.tsx:137`).
- [ ] `.terminalOk` `#00776A`, `.terminalDenied` `#B3125F`, `.cubeFace` `color-mix(in srgb, var(--card-accent) 8%, transparent)`.
- [ ] Run `npx vitest run app/components/homepage/heroScene` (existing `--card-accent` assertion must pass), then the 3 local commands. Commit.

### Task 10: Cobalt connectors, pills, porcelain scrim (PR 10)

**Files:** Modify `HeroScene.tsx`, `HeroScene.module.css`, `HeroSceneCard.module.css` (`.nameChip`), `app/constants/policy.ts` (`heroTextContrastPanelClassName`), `HeroScene.behaviour.test.tsx`.

- [ ] Add behavioural test: after focusing a card, the connector `<g>` has `color="rgb(var(--color-accent-primary))"`. Run `npx vitest run app/components/homepage/heroScene`; expect FAIL.
- [ ] Change `<g color={focusedCard.accentColor}>` to the cobalt string. Expect PASS.
- [ ] Tag pills: cobalt border and text, `surface` fill, same font metrics. Name chip: base `surface`, hover `surfaceElevated`, accent border kept.
- [ ] Scrim: spec 7.4 porcelain radial.
- [ ] Screenshot 375 and 1280 (`scale: 0.5`) in idle and focus states. If dimmed cards vanish, set dimmed opacity to 0.2; otherwise keep 0.12.
- [ ] Run the 3 local commands. Commit.

## Phase 5: Cleanup and release (prerequisite: Phases 1-4)

### Task 11: Design-system page (PR 11)

**Files:** Modify `app/config/designSystemConfiguration.ts`, `app/design-system/page.tsx` (25 raw size sites). Create or extend `app/config/designSystemConfiguration.test.ts`.

- [ ] Unit test: color tokens are exactly the 9 names of spec 7.1; typography tokens are exactly h1, h2, h3, body, small, caption using `text-*` scale classes. Run it; expect FAIL.
- [ ] Rewrite `designSystemTypographyTokens` to the 6 steps; migrate `page.tsx` sizes with the spec 7.6 table. Expect PASS.
- [ ] Run every `rg` in spec section 10; expect nothing. Run the 3 local commands. Commit.

### Task 12: Release (PR 12)

- [ ] Run the full section 10 suite (smoke) and the visual table at 375 and 1280 on `/`, `/work/pulseboard`, one other `/work/[caseStudySlug]`, `/design-system`.
- [ ] Open PR `design/porcelain-cobalt` into `main` with screenshots. Stop: merge (merge commit, no squash) only after the owner's OK.

---

## Self-review

- Coverage: 7.1 T1/T2/T5; 7.2 T2; 7.3 T6; 7.4 T9/T10; 7.5 T3; 7.6 T4/T7/T8/T11; 7.7 T5; 7.8 T2; 7.9.1 T12; 7.9.2-3 T5; 7.9.4 T4; 7.9.5 T7; 7.9.6 T10; 8 tests T4/T10; 10 T11/T12.
- Gaps settled here: (1) 7.6 and 8 leave tracking-in-token open; 7.9.4 settles it as classes. (2) `app/design-system/page.tsx` has 25 raw sizes the spec does not list; T11 covers them. (3) No spec test pins 9 tokens and 6 steps in the design-system config; T11 adds one. (4) Renames go first (PR 1) at today's values, so that PR is zero-visual.
- Names `surface`, `textMuted`, `text-{h1..caption}`, `tracking-kicker` match across tasks.
