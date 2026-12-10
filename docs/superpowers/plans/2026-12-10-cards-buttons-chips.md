# Cards, Buttons and Chips (Direction D) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the ad-hoc card, button, chip and input class strings with one token-backed set: gradient-border cards, gradient buttons, two chip kinds.

**Architecture:** Radius and shadow tokens go in the `@theme` block of `app/globals.css`. Four `@utility` blocks (`surface-card`, `button-primary`, `button-secondary`, `button-icon`) hold the layered gradients. `app/constants/policy.ts` keys then swap their radius/border/background/shadow/hover classes for those utilities and two shared chip constants. Layout, spacing and text classes in each key stay untouched.

**Tech Stack:** Next.js 16.1.1, Tailwind v4 (`@theme`, `@utility`), Vitest.

**Spec:** `docs/superpowers/specs/2026-12-10-cards-buttons-chips-design.md` (approved 2026-12-10)

📦 **7 PRs across 4 phases** (docs 1, tokens 1, utilities 1, wiring 4). All stack on `pc-11-design-system` (PR #105), in a chain.

## Global Constraints

- Radius tokens: `--radius-chip: 6px`, `--radius-control: 10px`, `--radius-card: 14px`, `--radius-shell: 16px`.
- Shadow tokens: `--shadow-card: 0 1px 2px rgb(11 20 38 / 0.05)`, `--shadow-card-hover: 0 8px 24px rgb(11 79 214 / 0.10)`.
- Card border rest: `linear-gradient(135deg, rgb(11 79 214 / .8), rgb(107 63 208 / .35) 50%, rgb(179 18 95 / .65))`; hover/focus: `linear-gradient(135deg, #0B4FD6, #6B3FD0 50%, #B3125F)`; border `1.5px solid transparent`; padding-box fill is the surface colour.
- Primary button (white text): rest `180deg, #2F6DF0 → #0B4FD6`, border `#0A46C2`, shadow `inset 0 1px 0 rgb(255 255 255 / .22), 0 1px 2px rgb(11 20 38 / .15)`; hover `#2563EB → #0A47C7`; pressed `#0A43B8 → #0B4FD6` + `inset 0 2px 4px rgb(11 20 38 / .25)`; disabled `#C9D4E8 → #B4C2DC`, opacity .7, no shadow, `cursor: not-allowed`.
- Secondary button (text `textPrimary`): rest `#FFFFFF → #EEF2F8`, border `borderDefault`; hover `#FFFFFF → #E6ECF6`, border `accentPrimary`; pressed `#E6ECF6 → #F2F5FA`; disabled opacity .45.
- Icon button: 40 × 40, secondary gradients, radius `control`, icon `accentPrimary` on hover.
- Focus ring on all four utilities: `outline: 2px solid accentPrimary; outline-offset: 2px` on `:focus-visible`.
- Hover and pressed rules apply only to enabled controls (`:not(:disabled)`).
- Neutral chip: `rounded-chip bg-surfaceElevated px-2.5 py-0.5 text-caption font-medium text-textSecondary`. Accent chip: same shape, `bg-accentPrimary/10 text-accentPrimary`.
- Input: `rounded-control border border-borderDefault bg-surface`, focus `border-accentPrimary` + focus ring.
- No hover transform on any card. No per-card accent colour. No gradient behind body text. No new dependency.
- Every gradient stop behind white text ≥ 4.5:1. Disabled exempt.
- The hero scene (`HeroScene.module.css`), the nav text link, carousel dots and the video play disc are not touched.
- Commands: `npm test 2>&1 | grep -E 'FAIL|passed|failed' | tail -n 40`; `npm run lint` (9 known warnings, no new ones); `npm run build 2>&1 | tail -n 40`.
- Stacked PRs merge bottom-up with merge commits, never squash. The final merge to main needs Arya's explicit OK.

## Review Focus

1. A keyboard user tabs onto a content card or selected-work tile that wraps a link: a visible cobalt ring must appear (smoke step, Task 4).
2. The service-inquiry submit button is disabled while sending: it must show the disabled gradient, not the hover gradient, on mouse-over (test in Task 3: `:not(:disabled)` in the hover selector).
3. Phone at 375 px: chip rows wrap with no horizontal overflow, icon buttons keep a 40 px tap target (smoke step, Task 7).
4. Selected-work tile with a full-bleed image: the image corners clip to the 14 px radius inside the gradient border (smoke step, Task 4).
5. Safari: the padding-box/border-box gradient border renders (smoke step, Task 4, checked in WebKit through the browser pane if available, else noted as unchecked).

---

## PR table

| # | Title | Scope (files) | ~Lines | Depends on | Tests (tier) | Verify by |
|---|---|---|---|---|---|---|
| 1 | docs: card, button, chip spec + plan | `docs/superpowers/specs/…`, `docs/superpowers/plans/…` | 330 (docs) | #105 | — | read |
| 2 | feat(tokens): radius + card shadow tokens | `globals.css`, `designSystemConfiguration.ts`, `designSystemConfiguration.test.ts` | 40 | 1 | 🔬 unit | npm test |
| 3 | feat(ui): gradient card and button utilities | `globals.css`, `colorContrast.test.ts`, new `componentUtilities.test.ts` | 150 | 2 | 🔬 unit | npm test, build |
| 4 | feat(cards): gradient-border cards | `policy.ts`, new `app/constants/componentPolicy.test.ts` | 80 | 3 | 🎭 behavioural, 💨 smoke | test + browser |
| 5 | refactor(shells): shell radius token | `policy.ts`, `carouselBleedSnap.test.tsx` | 25 | 4 | 🎭 behavioural | npm test |
| 6 | feat(buttons): gradient primary, secondary, icon buttons | `policy.ts`, `componentPolicy.test.ts` | 80 | 5 | 🎭 behavioural, 💨 smoke | test + browser |
| 7 | feat(chips): neutral and accent chips, input | `policy.ts`, `CaseStudyProductChapter.tsx`, `componentPolicy.test.ts` | 90 | 6 | 🎭 behavioural, 💨 smoke | test + browser at 1280 / 375 |

PR 1 already exists as branch `cbc-spec` (spec commit `f34a3be`); this plan file joins it. PRs 2–7 use branches `cbc-02-tokens` … `cbc-07-chips`, each cut from the previous one. PRs 2 and 3 add code nothing uses yet, so main never shows a half-styled page.

---

### Task 1: Tokens (PR 2)

**Files:**
- Modify: `app/globals.css:22-32` (radius and shadow tokens)
- Modify: `app/config/designSystemConfiguration.ts:65-70` (`designSystemRadiusTokens`)
- Test: `app/config/designSystemConfiguration.test.ts`

**Interfaces:**
- Produces: Tailwind classes `rounded-chip`, `rounded-control`, `rounded-card`, `rounded-shell`, `shadow-card`, `shadow-card-hover`; CSS variables of the same names.

- [ ] **Step 1: Write the failing test** in `designSystemConfiguration.test.ts`

```ts
it("lists the four component radius tokens", () => {
  const names = designSystemRadiusTokens.map((token) => token.variable);
  expect(names).toEqual(expect.arrayContaining([
    "--radius-chip", "--radius-control", "--radius-card", "--radius-shell",
  ]));
  expect(designSystemRadiusTokens.find((t) => t.variable === "--radius-card")?.tailwindClass).toBe("rounded-card");
});
```

- [ ] **Step 2: Run, expect FAIL** (`npm test -- designSystemConfiguration`, missing entries).
- [ ] **Step 3: Add the four radius and two shadow tokens** to `globals.css` with the Global Constraints values, keep the existing ones; add the four entries to `designSystemRadiusTokens` in the existing `{ name, variable, tailwindClass }` shape.
- [ ] **Step 4: Run, expect PASS.** Then `npm run build 2>&1 | tail -n 40` passes.
- [ ] **Step 5: Commit** `feat(tokens): radius and card shadow tokens`.

### Task 2: Utilities (PR 3)

**Files:**
- Modify: `app/globals.css` (four `@utility` blocks, after the existing ones at `:96-164`)
- Modify: `app/config/colorContrast.test.ts` (pairs list near `:36`)
- Create: `app/config/componentUtilities.test.ts`

**Interfaces:**
- Consumes: Task 1 tokens.
- Produces: utility classes `surface-card`, `button-primary`, `button-secondary`, `button-icon`.

- [ ] **Step 1: Write failing contrast pairs** in `colorContrast.test.ts`, using the existing `contrastRatio(foreground: RgbTriplet, background: RgbTriplet)` and the existing it-template at `:43`, floor 4.5:
  - white `[255,255,255]` on `[47,109,240]` (#2F6DF0), `[11,79,214]` (#0B4FD6), `[37,99,235]` (#2563EB), `[10,71,199]` (#0A47C7), `[10,67,184]` (#0A43B8)
  - accentPrimary `[11,79,214]` on accent tint `[231,237,251]`
  - textPrimary `[11,20,38]` on `[238,242,248]` (#EEF2F8)

  These pass at once (the values are chosen to pass). Add one guard: `expect(contrastRatio([255,255,255],[61,122,245])).toBeLessThan(4.5)` named `"rejected mockup hover stop #3D7AF5 stays below 4.5:1"`.

- [ ] **Step 2: Write the failing utilities test** `componentUtilities.test.ts`: read `app/globals.css` as text (`fs.readFileSync`) and assert
  - each of `@utility surface-card`, `@utility button-primary`, `@utility button-secondary`, `@utility button-icon` appears once;
  - the `button-primary` block contains `#2F6DF0`, `#2563EB`, `#0A43B8`, `#C9D4E8` and the text `:not(:disabled)`;
  - the `surface-card` block contains `padding-box`, `border-box`, `1.5px solid transparent`, and no `translate`;
  - each of the four blocks contains `:focus-visible`.
- [ ] **Step 3: Run, expect FAIL** on the utilities test.
- [ ] **Step 4: Write the four `@utility` blocks** with the Global Constraints values. Use the existing `@theme` colour variables for surface, borderDefault, textPrimary and accentPrimary. Use `var(--radius-card)` / `var(--radius-control)` and `var(--shadow-card)` / `var(--shadow-card-hover)`. Transition `box-shadow, border-color, color` 180ms; no transform.
- [ ] **Step 5: Run tests and build, expect PASS.**
- [ ] **Step 6: Commit** `feat(ui): gradient card and button utilities`.

### Task 3: Cards (PR 4)

**Files:**
- Modify: `app/constants/policy.ts` — `contentCardPolicy.containerBaseClassName` and `.linkInteractiveClassName` (`:236-240`), `button3DPolicy.variantClassName.card` (`:261`), `homepageSelectedWorkSectionPolicy.tileCardClassName` (`:288`), `pulseboardCaseStudyPagePolicy.factCardClassName` (`:439`), `.performanceCardClassName` (`:447`)
- Create: `app/constants/componentPolicy.test.ts`

**Interfaces:**
- Consumes: `surface-card` (Task 2).

- [ ] **Step 1: Write failing tests** in `componentPolicy.test.ts`:

```ts
const cardKeys = {
  contentCard: contentCardPolicy.containerBaseClassName,
  button3DCard: button3DPolicy.variantClassName.card,
  selectedWorkTile: homepageSelectedWorkSectionPolicy.tileCardClassName,
  pulseboardFact: pulseboardCaseStudyPagePolicy.factCardClassName,
  pulseboardPerformance: pulseboardCaseStudyPagePolicy.performanceCardClassName,
};
it.each(Object.entries(cardKeys))("%s uses surface-card with no lift or legacy shadow", (_, className) => {
  expect(className.split(/\s+/)).toContain("surface-card");
  expect(className).not.toMatch(/-translate-y|rgb\(0 0 0|shadow-\[|rounded-(xl|lg)\b|bg-gradient-to/);
});
it("content card hover classes carry no lift", () => {
  expect(contentCardPolicy.linkInteractiveClassName).not.toMatch(/-translate-y/);
});
it("policy.ts holds no dark-theme shadow", () => {
  const source = readFileSync("app/constants/policy.ts", "utf8");
  expect(source).not.toContain("rgb(0 0 0");
});
```

- [ ] **Step 2: Run, expect FAIL.**
- [ ] **Step 3: In each card key, replace the radius, border, background, shadow and hover-transform/border/shadow classes with `surface-card`.** Keep layout, aspect, padding, overflow and text classes. `button3DPolicy.variantClassName.card` and `contentCardPolicy.containerBaseClassName` must not diverge: if their remaining classes match, point one at the other.
- [ ] **Step 4: Run tests, lint and build, expect PASS.**
- [ ] **Step 5: Smoke** in the browser pane at 1280 px: homepage services cards, selected-work tiles, Pulseboard fact cards. Check that the gradient border is visible and brightens on hover. Tab onto a card link and confirm the focus ring shows (Review Focus 1). Confirm the tile image clips to the radius (Review Focus 4). Note whether a WebKit check was possible (Review Focus 5).
- [ ] **Step 6: Commit** `feat(cards): gradient-border cards`.

### Task 4: Shells (PR 5)

**Files:**
- Modify: `app/constants/policy.ts` — `meshEditorialSurfacePolicy.shellBaseClassName` (`:98`), `.carouselShellBaseClassName` (`:103`), `caseStudyArticleShellPolicy.caseStudyHeaderCardClassName` (`:159`), `homepageServicesSectionPolicy.dialogClassName` (`:501`)
- Modify: `app/components/homepage/carouselBleedSnap.test.tsx:74,100`

- [ ] **Step 1: Change the test assertions** at `:74` and `:100` from `"rounded-2xl"` to `"rounded-shell"`; add to `componentPolicy.test.ts` an `it.each` over the four keys asserting each contains `rounded-shell` and none of `rounded-xl`/`rounded-2xl`.
- [ ] **Step 2: Run, expect FAIL.**
- [ ] **Step 3: Swap the radius class only** in the four keys. Borders and shadows stay.
- [ ] **Step 4: Run, expect PASS.**
- [ ] **Step 5: Commit** `refactor(shells): shell radius token`.

### Task 5: Buttons (PR 6)

**Files:**
- Modify: `app/constants/policy.ts` — `button3DPolicy.variantClassName.primary` (`:259`), `.pillLink` (`:269`), `siteHeaderNavigationPolicy.phoneCallToActionPillClassName` (`:129`), `homepageServicesSectionPolicy.bookLinkClassName` (`:499`), `.submitButtonClassName` (`:513`), `homepageSelectedWorkSectionPolicy.scrollControlButtonClassName` (`:285`), `homepageProductionProofSectionPolicy.carouselArrowButtonClassName` (`:363`), `homepageServicesSectionPolicy.dialogCloseButtonClassName` (`:504`)
- Test: `app/constants/componentPolicy.test.ts`, and `app/constants/siteHeaderNavigationPolicy.test.ts` if it pins the old pill classes

**Interfaces:**
- Consumes: `button-primary`, `button-secondary`, `button-icon` (Task 2).
- Produces: module-level `const iconButtonClassName` in `policy.ts`, used by the three icon keys.

- [ ] **Step 1: Write failing tests:** the three primary keys contain `button-primary`; the two secondary keys contain `button-secondary`; none of the five contains `rounded-full`, `backdrop-blur` or `bg-accentPrimary/`; the three icon keys are strictly equal (`toBe`) to each other and contain `button-icon`.
- [ ] **Step 2: Run, expect FAIL.**
- [ ] **Step 3: Swap radius/border/background/shadow/hover classes** for the utility in each key. Keep size, padding and text classes. Add `iconButtonClassName` and point the three icon keys at it.
- [ ] **Step 4: Run tests (including `siteHeaderNavigationPolicy.test.ts`, updating its pinned classes if they assert the old pill look), lint and build. Expect PASS.**
- [ ] **Step 5: Smoke** at 1280 px: "View work" primary, service dialog "Start an inquiry" and submit, carousel arrows, dialog close. Check hover, pressed and keyboard focus. Disable the submit button (send the form with the network blocked, or set `disabled` via devtools) and hover it: the disabled gradient must show (Review Focus 2).
- [ ] **Step 6: Commit** `feat(buttons): gradient primary, secondary and icon buttons`.

### Task 6: Chips and input (PR 7)

**Files:**
- Modify: `app/constants/policy.ts` — chip keys `homepageTechnologyStackSectionPolicy.technologyItemRowClassName` (`:57`), `homepageExperienceSectionPolicy.timelineEngagementTagClassName` (`:79`), `homepageSelectedWorkSectionPolicy.stackChipClassName` (`:312`), `homepageProductionProofSectionPolicy.metricBuiltAtPillClassName` (`:379`), `homepageServicesSectionPolicy.tagClassName` (`:496`); accent keys `homepageProductionProofSectionPolicy.metricInProductionPillClassName` (`:381`), `pulseboardCaseStudyPagePolicy.highlightedChipClassName` (`:463`); input `homepageServicesSectionPolicy.fieldInputClassName` (`:508`)
- Modify: `app/components/work/CaseStudyProductChapter.tsx:74,171`
- Test: `componentPolicy.test.ts`, `CaseStudyProductChapter.test.tsx` if it pins chip classes

**Interfaces:**
- Produces: `export const chipPolicy = { neutralClassName: string, accentClassName: string }` in `policy.ts`, values from Global Constraints.

- [ ] **Step 1: Write failing tests:** the five neutral keys each `toBe(chipPolicy.neutralClassName)` (or start with it, if a key keeps a layout class such as a row flex: then `toContain`), the two accent keys use `chipPolicy.accentClassName`, `chipPolicy.neutralClassName` contains `rounded-chip` and no `border`, `fieldInputClassName` contains `rounded-control`, `border-borderDefault`, `bg-surface`, `focus-visible:` and no `textSecondary/50`.
- [ ] **Step 2: Run, expect FAIL.**
- [ ] **Step 3: Add `chipPolicy`, point the seven keys at it, restyle the input.** In `CaseStudyProductChapter.tsx` replace the inline chip strings at `:74` and `:171` with `chipPolicy.neutralClassName`.
- [ ] **Step 4: Run tests, lint and build. Expect PASS.**
- [ ] **Step 5: Smoke** at 1280 and 375 px: homepage tech stack, experience tags, selected-work stack chips, production-proof pills, service tags and form, the Pulseboard highlighted chips, and a case-study chapter. No horizontal overflow at 375 (Review Focus 3); icon buttons still 40 px. Reset the viewport to desktop after.
- [ ] **Step 6: Commit** `feat(chips): neutral and accent chips, input`.

### Task 7: Open the PR stack

- [ ] **Step 1:** Push `cbc-spec` and `cbc-02-tokens` … `cbc-07-chips` (after Arya's push OK), and open the PRs from the table, each based on the previous branch, PR 1 on `pc-11-design-system`. Each body: Summary, Stack note, Checks, ending with the attribution line.
