# Cards, buttons and chips: direction D (gradient)

Status: draft for approval · Builds on: Porcelain Cobalt (`2026-12-09-porcelain-cobalt-design.md`) · Mockup: `.superpowers/design/cards-buttons-chips.html`, tab D

## Intent

The site's cards, buttons and chips grew one string at a time. Today there are 7 radii, about 15 border styles, 6 shadows and 5 hover patterns. The primary button is an outline, so it reads as secondary. Cards still carry a dark-theme drop shadow (`rgb(0 0 0 / 0.9)`). Arya picked direction D: A's calm enterprise base, plus a soft gradient on every button state and a gradient border on cards instead of per-card accent colours. Goal: one small, consistent component set with a recognisable signature edge.

## Goals

- One radius scale, two card shadows, one hover rule for cards, one focus ring for everything interactive.
- Solid-feeling cobalt primary button with a gradient in rest, hover, pressed, focus and disabled states.
- Every content card shares one gradient border (cobalt → violet → magenta) that brightens on hover.
- Chips collapse to two kinds: neutral and accent.
- Duplicate class strings merge into one each (icon buttons, card strings, tag vs built-at pill).

## Non-goals

- The 3D hero scene (`HeroScene.module.css` cards, tag pill, name chip, flip and done pills). It has its own look and was just tuned.
- Nav text link, carousel dots, video play disc.
- Dark mode.
- A ghost button. Nothing on the site uses one today (YAGNI).

## Anti-goals

- No hover lift (`-translate-y-*`) on any card.
- No per-card accent colour on content cards.
- No gradient behind body text. Gradients live on buttons and card borders only.
- No new dependency.

## Approaches considered

| Direction | Trade-off | Outcome |
|---|---|---|
| A · Crisp enterprise | Clear hierarchy, smallest change; felt generic | Base for D |
| B · Soft elevated | Premium; soft shadows fade on #F2F5FA and fight the floating hero | Rejected |
| C · Outlined editorial | Personality; outline buttons keep weak hierarchy, uppercase chips read slower | Rejected |
| **D · Gradient** | A plus gradient buttons and gradient-border cards | **Picked by Arya** |

## Design

### Tokens (`app/globals.css`, `@theme`)

| Token | Value | Used by |
|---|---|---|
| `--radius-chip` | 6px | chips |
| `--radius-control` | 10px | buttons, icon buttons, inputs |
| `--radius-card` | 14px | content cards |
| `--radius-shell` | 16px | section shells, case-study header, dialog |
| `--shadow-card` | `0 1px 2px rgb(11 20 38 / 0.05)` | card at rest |
| `--shadow-card-hover` | `0 8px 24px rgb(11 79 214 / 0.10)` | card on hover and focus |

Existing `radius-sm/md/lg/full` and `shadow-sm/md/lg/case-study-elevated` stay for everything outside this scope.

### Component utilities (`app/globals.css`, `@utility`)

Layered gradient backgrounds and the padding-box/border-box trick do not fit readable Tailwind class strings, so these five live as `@utility` blocks. Everything else stays as class strings in `app/constants/policy.ts`.

**`surface-card`**
- Background: `linear-gradient(surface, surface) padding-box, linear-gradient(135deg, rgb(11 79 214 / .8), rgb(107 63 208 / .35) 50%, rgb(179 18 95 / .65)) border-box`.
- Border: `1.5px solid transparent`. Radius `card`. Shadow `card`.
- Hover and `:focus-visible`: border gradient goes fully saturated (`#0B4FD6, #6B3FD0 50%, #B3125F`), shadow `card-hover`. No transform.
- Transition: `box-shadow` 180ms. The gradient swaps without a tween (browsers cannot tween gradients).

**`button-primary`** (white text)

| State | Background | Extra |
|---|---|---|
| Rest | `180deg, #2F6DF0 → #0B4FD6` | border `#0A46C2`, `inset 0 1px 0 rgb(255 255 255 / .22), 0 1px 2px rgb(11 20 38 / .15)` |
| Hover | `180deg, #2563EB → #0A47C7` | same shadow |
| Pressed (`:active`) | `180deg, #0A43B8 → #0B4FD6` | `inset 0 2px 4px rgb(11 20 38 / .25)` |
| Focus | rest or hover look + focus ring | |
| Disabled | `180deg, #C9D4E8 → #B4C2DC` | opacity .7, no shadow, `cursor: not-allowed` |

Hover changed from the mockup's `#3D7AF5` top stop: that stop gives 3.96:1 with white text, below AA. `#2563EB` gives 5.2:1.

**`button-secondary`** (text `textPrimary`): rest `#FFFFFF → #EEF2F8` with border `borderDefault`; hover `#FFFFFF → #E6ECF6`, border `accentPrimary`; pressed `#E6ECF6 → #F2F5FA`; disabled opacity .45.

**`button-icon`**: 40 × 40, `button-secondary` gradients, radius `control`, icon turns `accentPrimary` on hover.

**Focus ring (all four controls and `surface-card`)**: `outline: 2px solid accentPrimary; outline-offset: 2px` on `:focus-visible`.

### Chips and input (class strings in `policy.ts`)

- **Neutral chip**: `rounded-chip bg-surfaceElevated px-2.5 py-0.5 text-caption font-medium text-textSecondary`, no border.
- **Accent chip**: same shape, `bg-accentPrimary/10 text-accentPrimary`.
- **Input**: `rounded-control border border-textMuted bg-surface` (`borderDefault` is 1.48:1 on surface, below the 3:1 WCAG 1.4.11 floor for input boundaries); focus `border-accentPrimary` plus the focus ring.

### Mapping (current key → new look)

| Key in `policy.ts` | Becomes |
|---|---|
| `contentCardPolicy.containerBaseClassName` (+ hover in `linkInteractiveClassName`) | `surface-card` |
| `button3DPolicy.variantClassName.card` | `surface-card` (same string as above, one constant) |
| `homepageSelectedWorkSectionPolicy.tileCardClassName` | `surface-card` |
| `pulseboardCaseStudyPagePolicy.factCardClassName`, `.performanceCardClassName` | `surface-card` |
| `meshEditorialSurfacePolicy.shellBaseClassName`, `.carouselShellBaseClassName` | `rounded-shell`, borders unchanged |
| `caseStudyArticleShellPolicy.caseStudyHeaderCardClassName` | `rounded-shell`, borders unchanged |
| `homepageServicesSectionPolicy.dialogClassName` | `rounded-shell`, shadow unchanged |
| `button3DPolicy.variantClassName.primary` | `button-primary` |
| `homepageServicesSectionPolicy.bookLinkClassName`, `.submitButtonClassName` | `button-primary` |
| `siteHeaderNavigationPolicy.phoneCallToActionPillClassName`, `button3DPolicy.variantClassName.pillLink` | `button-secondary` |
| `homepageSelectedWorkSectionPolicy.scrollControlButtonClassName`, `homepageProductionProofSectionPolicy.carouselArrowButtonClassName`, `homepageServicesSectionPolicy.dialogCloseButtonClassName` | one shared `button-icon` constant |
| `homepageTechnologyStackSectionPolicy.technologyItemRowClassName`, `homepageExperienceSectionPolicy.timelineEngagementTagClassName`, `homepageSelectedWorkSectionPolicy.stackChipClassName`, `homepageProductionProofSectionPolicy.metricBuiltAtPillClassName`, `homepageServicesSectionPolicy.tagClassName`, chips in `CaseStudyProductChapter.tsx:74,171` | neutral chip (one constant) |
| `homepageProductionProofSectionPolicy.metricInProductionPillClassName`, `pulseboardCaseStudyPagePolicy.highlightedChipClassName` | accent chip (one constant) |
| `homepageServicesSectionPolicy.fieldInputClassName` | input |

Also: `app/config/designSystemConfiguration.ts` lists the four new radius tokens. `carouselBleedSnap.test.tsx` asserts `rounded-shell` in place of `rounded-2xl` (same 16px).

## Constraints

- Every gradient stop behind white text keeps at least 4.5:1 contrast. Disabled states are exempt (WCAG).
- Accent chip text on its tint keeps at least 4.5:1.
- Border alpha floor from the Porcelain Cobalt spec (7.1) still holds for shells.
- Merging to main deploys production: the final merge waits for Arya's explicit OK.

## Tests

- 🔬 **Unit**: the existing palette contrast test gains the primary-button stops (rest, hover, pressed) against white, and the accent-chip pair. The config test pins the four radius tokens.
- 🎭 **Behavioural**: a test asserts `policy.ts` holds no `rgb(0 0 0`, no `-translate-y` on card keys, and that the three icon-button keys and the five neutral-chip keys each resolve to one shared constant.
- 💨 **Smoke**: `npm run build`, lint at the 9 known warnings, and a browser check at 1280 and 375 px of the homepage, a case study and the Pulseboard page: gradient border visible, primary button states, no overflow.

## Left to the builder

- Exact class-name spelling of the shared chip and icon constants.
- Whether `surface-card` focus applies with `:focus-visible` on the card or `:focus-within` for cards that wrap a link. Pick per component so that keyboard focus always shows a ring.
