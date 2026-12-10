# Porcelain Cobalt: site-wide light redesign

Date: 2026-12-09
Base: `origin/main` at `111ebc9`
Status: design approved for planning. Items marked **(our call)** were decided by the design lead, not the owner. Everything else was decided by the owner.

## TL;DR

- Next action: the builder slices this into PRs (foundations first, see "What is left to the builder").
- The whole site goes light: porcelain page, white surfaces, ink text, one cobalt accent, magenta used only as decoration.
- The color tokens drop from 12 names to 9. Today, 3 accent names hold 1 value, and the 2 glow tokens hold the border value.
- One font (Plus Jakarta Sans) and one type scale. Lato and every hand-typed size go away.
- A unit test fails the build if any text token drops below its contrast floor.

## 1. Intent

Today the site is a dark slate page with a single teal hue. The owner names four problems: the site is one teal hue, the shaded text reads poorly, line-heights are inconsistent, and it "doesn't feel standard". Porcelain Cobalt (system 4 in the palette study) fixes all four with a light, cool, high-contrast system and a single type scale that every text element uses.

## 2. Goals

Each goal can be checked on the built site.

| # | Goal | Checked by |
|---|---|---|
| G1 | Every page renders in the Porcelain Cobalt light palette, including the 3D hero scene | Visual pass at 375 and 1280 px |
| G2 | Body text tokens reach at least 7:1 contrast and muted text reaches at least 4.5:1 on every surface | Contrast unit test |
| G3 | One color token per job, with no aliases | `rg` checks in section 10 |
| G4 | One font family and one type scale, with no hand-typed sizes outside the hero card illustrations | `rg` checks plus computed styles |
| G5 | Line-height comes from the scale token, never from a separate `leading-*` utility | `rg` checks |

## 3. Non-goals

- No copy changes. Every string stays as it is.
- No layout restructure. Grids, section order, DOM structure, spacing and breakpoints stay. Type size changes may reflow text, and that is expected.
- No dark-mode toggle, no `prefers-color-scheme` dark variant, no theme switcher.
- No new dependencies. Plus Jakarta Sans already loads through `next/font/google`.
- No change to the Open Graph share image (`app/opengraph-image.tsx`). It keeps its dark teal card for now. **(our call)** It is a separate surface, and a follow-up PR can restyle it.

## 4. Anti-goals

These are results the builder must actively avoid.

- Do not ship a "dark stage" anywhere, including a dark panel behind the hero scene. The owner rejected that variant.
- Do not carry dark-tuned values across: pure black shadows (`rgb(0 0 0 / 0.35)`), white shine at 18%, `color-scheme: dark`.
- Do not reduce text contrast with opacity. No `/NN` alpha modifier on a text color utility. Use `textSecondary` or `textMuted`.
- Do not use gradient-clipped text. Gradient text is the "shaded text" the owner flagged. **(our call)**
- Do not add an alias token "for later". Each token has one job.
- Do not leave Lato loaded, even if unused.

## 5. Constraints

- Tailwind v4 with `@config "../tailwind.config.ts"` and an `@theme inline` block in `app/globals.css`. Colors are `R G B` triplets in `:root`, consumed as `rgb(var(--x) / <alpha-value>)`. Keep that shape.
- Class strings live mostly in `app/constants/policy.ts` (520 lines). Most edits land there.
- `vitest.config.ts` only includes `app/**/*.test.ts(x)` and `design-system/**/*.test.tsx`. A `design-system/**/*.test.ts` file is **not collected**. Name the contrast test `*.test.tsx` or put it under `app/`.
- The `/design-system` page reads `app/config/designSystemConfiguration.ts`. It must list the new tokens and scale, or it shows tokens that no longer exist.
- Hero tag pills sit on a fixed geometry (`narrowTagRowHeight = 44` in `heroSceneFocusLayout.ts`). Pill and name-chip font metrics must not change.
- `HeroSceneCard.test.tsx` asserts `--card-accent:${card.accentColor}`. It reads from config, so it still passes when the hex values change.
- `Typography.navigationLabel.test.tsx` asserts navigation label classes. It needs an update when the tracking changes.

## 6. Approaches considered

| Option | What it is | Verdict |
|---|---|---|
| Apple dark/light | System-gray dual theme | Rejected by owner |
| Ember Graphite | Warm charcoal, copper and teal, dark | Rejected by owner |
| Antigravity dark stage | Light site, dark 3D hero stage | Rejected by owner |
| Paper and Ink | Warm ivory, navy, vermilion, light | Not chosen |
| **Porcelain Cobalt** | Cool porcelain, ink, cobalt, magenta spark, light | **Chosen by owner** |
| Re-skin values only, keep 12 token names | Smallest diff | Rejected **(our call)**: keeps 3 accent aliases and glow equal to border, the confusion that caused the single-hue look |
| Collapse tokens plus one type scale | Medium diff, one source of truth | **Chosen** |

## 7. Decisions

### 7.1 Color tokens

The values come from `porcelainCobalt` in the palette study. Each value is written as an `R G B` triplet in `:root`. Set `color-scheme: light`.

| Token | Hex | Job |
|---|---|---|
| `backgroundPage` | `#F2F5FA` | Page (on `<html>`) |
| `surface` (new) | `#FFFFFF` | Cards, panels, shells, dialogs, sticky case-study panels |
| `surfaceElevated` | `#E6ECF6` | Inset wells and hover fills only (see the mapping below) |
| `borderDefault` | `#CBD5E6` | Every border and divider |
| `textPrimary` | `#0B1426` | Headings, body |
| `textSecondary` | `#34425E` | Supporting body, captions |
| `textMuted` (new) | `#4F5D78` | Meta, timestamps, de-emphasised labels |
| `accentPrimary` | `#0B4FD6` | Links, buttons, focus rings, kickers, connectors, tag pills |
| `accentSecondary` | `#B3125F` | Decoration only. Never running text **(our call)** |

Measured contrast (WCAG):

| Foreground | on page | on surface | on surfaceElevated |
|---|---|---|---|
| textPrimary | 16.82 | 18.38 | 15.49 |
| textSecondary | 9.21 | 10.06 | 8.48 |
| textMuted | 6.06 | 6.63 | 5.58 |
| accentPrimary | 6.19 | 6.77 | 5.70 |
| accentSecondary | 6.06 | 6.63 | 5.58 |

**Collapse map** (our call, owner-directed). Delete the old name from `globals.css`, `tailwind.config.ts` and `designSystemConfiguration.ts`, and rewrite every use.

| Old token | Today's value | Becomes |
|---|---|---|
| `accentHighlight` | same as accentPrimary | `accentPrimary` |
| `accentSecondary` as **text** (`tileKickerClassName`, the kicker at policy.ts:375) | same as accentPrimary | `accentPrimary` |
| `accentSecondary` as **fill, icon, gradient end** (policy.ts:428-429, 465, gradient bars) | same as accentPrimary | stays `accentSecondary` (now magenta) |
| `surfaceMuted` | same as surfaceElevated | `surface`, except the insets below |
| `surfaceElevated` (today's panels: policy.ts:160, 170, 444, 452, 506) | panel | `surface` |
| Inset wells: `tileCodePreviewPanelClassName`, tile preview frame (policy.ts:297), hero card header strip, `.nameChip:hover`, any `hover:bg-surface*` | panel | `surfaceElevated` |
| `borderMuted` | same as borderDefault | `borderDefault` |
| `glowViolet` | same as borderDefault | mesh orb uses `accentPrimary/8` |
| `glowCyan` | same as borderDefault | mesh orb uses `accentSecondary/6` |
| `border-black/10` (header) | n/a | `borderDefault` |
| `backdrop:bg-black/70` (dialog) | n/a | `backdrop:bg-textPrimary/40` |

Alpha rules **(our call)**:

- Text: no alpha modifier. Today's 5 sites change as follows: `textPrimary/70` and `textPrimary/80` become `textSecondary`, `textSecondary/70` becomes `textMuted`, `accentSecondary/90` becomes `accentPrimary`, and `accentPrimary/40` becomes `textMuted` if it is text or stays if it is a border.
- Borders: drop alpha below `/70` (the `/30` borders vanish on porcelain). Use solid `borderDefault`.
- Surfaces: alpha on `surface` is allowed. White at 30% over porcelain is the intended faint lift.

Leave media overlays on video (`bg-black/55`, `text-white`, `bg-black` video frame) unchanged. They sit on footage, not on the page.

### 7.2 Shadows (our call)

Use ink-tinted, soft shadows. Replace the four shadow tokens:

```
--shadow-sm: 0 1px 2px 0 rgb(11 20 38 / 0.06);
--shadow-md: 0 1px 2px 0 rgb(11 20 38 / 0.05), 0 6px 16px -6px rgb(11 20 38 / 0.12);
--shadow-lg: 0 2px 4px 0 rgb(11 20 38 / 0.05), 0 16px 32px -12px rgb(11 20 38 / 0.16);
--shadow-case-study-elevated: 0 24px 48px -16px rgb(11 20 38 / 0.14), 0 0 0 1px rgb(var(--color-border-default));
```

### 7.3 Background atmosphere (our call)

Keep the DOM of `DriftingGlowBackground` and `MeshGlowBackdrop` (no layout change), and recolor only:

- `.drifting-glow-primary`: `accentPrimary / 0.06`
- `.drifting-glow-secondary`: `accentSecondary / 0.04`
- `.drifting-glow-tertiary`: `surface / 0.9`
- The mesh orbs follow the collapse map. Keep the accent wash orb's alpha at or below 0.08.

### 7.4 3D hero scene (our call)

The scene goes light, with no dark stage.

- **Cards** (`HeroSceneCard.module.css` `.face`): `background: rgb(var(--color-surface))`, `border: 1px solid rgb(var(--color-border-default))`, and `box-shadow: var(--shadow-lg)`. The header strip uses `surfaceElevated`.
- **Card accents**: use only the 4 system-4 hexes, 3 cards each, with no two neighbours in config order sharing a hex.

  | Card slug | Old | New |
  |---|---|---|
  | automixpilot | #7F77DD | `#6B3FD0` violet |
  | postgres-mcp | #5DCAA5 | `#00776A` teal |
  | shop-management | #EF9F27 | `#B3125F` magenta |
  | pulseboard | #378ADD | `#0B4FD6` cobalt |
  | ai-secure-share | #D85A30 | `#B3125F` magenta |
  | agent-dev-tools | #7F77DD | `#6B3FD0` violet |
  | syncoderslabs (poster) | #5DCAA5 | `#00776A` teal |
  | scroll-engine | #1D9E75 | `#0B4FD6` cobalt |
  | mindflow | #D4537E | `#B3125F` magenta |
  | trinetra (poster) | #FAC775 | `#6B3FD0` violet |
  | getbujo | #EF9F27 | `#0B4FD6` cobalt |
  | aiclicks | #1D9E75 | `#00776A` teal |

- **Poster cards**: fill with `var(--card-accent)`. The poster word and rule become `#FFFFFF` (contrast 5.46 to 6.77). Delete `posterBackgroundColor` from the config type, the 2 entries and `HeroSceneCard.tsx:137`. The white shine stays, since it now sits on a colored fill.
- **Hard-coded card colors**: `.terminalOk` becomes `#00776A`, `.terminalDenied` becomes `#B3125F`, `.cubeFace` background becomes `color-mix(in srgb, var(--card-accent) 8%, transparent)`, and the button text on accent fill stays `#fff`.
- **Connectors**: always cobalt. In `HeroScene.tsx`, change `<g color={focusedCard.accentColor}>` to `color="rgb(var(--color-accent-primary))"`.
- **Tag pills**: `border: 1px solid rgb(var(--color-accent-primary))`, `color: rgb(var(--color-accent-primary))`, `background: rgb(var(--color-surface))`. Keep the font-size and line-height (fixed geometry).
- **Name chip**: keep the focused card's accent border. Base background `surface`, hover `surfaceElevated`. Keep the size.
- **Scrim** behind the hero copy (`heroTextContrastPanelClassName`): a porcelain radial, `radial-gradient(ellipse_at_center, rgb(var(--color-background-page)/0.92) 0%, rgb(var(--color-background-page)/0.6) 45%, transparent 72%)`.
- **Card slot opacity**: keep 0.55, focused 1, dimmed 0.12 with blur. Check the dimmed cards still read as cards against porcelain. If they vanish, raise dimmed to 0.2. That is the only tuning allowed here.
- The miniature UI inside the cards (10 and 11 px mono text, icons) is illustration, not reading text. It is exempt from the type scale and the contrast test, but it is recolored.

### 7.5 Font

- Use Plus Jakarta Sans everywhere. Remove `Lato` from `app/layout.tsx`, `--font-heading` from `@theme inline`, and every `font-heading` class. That covers 4 in `Typography.tsx`, `tileTitleClassName`, and `.posterWord` (which becomes `var(--font-sans)`).
- This also fixes the weight mismatch: Lato loaded only 700 while the headings asked for 600.
- Geist Mono stays for code and terminal text.
- Keep the loaded weights 400-800. The builder may trim unused weights only if `rg` proves them unused.

### 7.6 Type scale

Define one scale as Tailwind v4 `@theme` text tokens in `app/globals.css`, so each token generates a `text-*` utility with its line-height built in. Then `Typography.tsx` maps components to those utilities only. **(our call)** The values must live in CSS because `.case-study-reading` and the CSS modules need `var()` access, but `Typography.tsx` remains the only place components pick a style.

| Token | Size | Line-height | Weight | Tracking | Used by |
|---|---|---|---|---|---|
| `text-h1` | `clamp(3rem, 2.586rem + 1.768vw, 4rem)`: 48 px at 375, 64 px at 1280 | 1.05 | 600 | -0.02em | `Heading level="h1"` |
| `text-h2` | `clamp(2rem, 1.793rem + 0.884vw, 2.5rem)`: 32 px at 375, 40 px at 1280 | 1.15 | 600 | -0.01em **(our call)** | h2 |
| `text-h3` | 22 px (1.375rem) | 1.3 | 600 | 0 | h3, and h4 **(our call)**: h4 has no own step |
| `text-body` | 17 px (1.0625rem) | 1.65 | 400 | 0 | `BodyText`, prose |
| `text-small` | 14 px (0.875rem) | 1.55 | 400 | 0 | secondary UI text |
| `text-caption` | 12 px (0.75rem) | 1.5 | 400 | 0 | `Caption`, chips, meta |
| `tracking-kicker` | n/a | n/a | n/a | 0.08em | every uppercase kicker or label |

Fluid h1 and h2 are an **(our call)**: one token, no breakpoint class, and the result lands exactly on the owner's numbers at both verification widths.

`Typography.tsx` after the change:

- `headingLevelClasses`: `h1: "text-h1 font-semibold tracking-[-0.02em] text-textPrimary"`. Put the tracking in the `@theme` token if Tailwind v4 accepts `--text-h1--letter-spacing`; otherwise use the class. h2 and h3 follow the same pattern, and h4 uses `text-h3`.
- `bodySizeClasses`: `sm` maps to `text-small`, `base` to `text-body`. **Delete `lg`** and move its callers to `base`. The stat value that sits on `size="lg"` keeps its own `sm:text-2xl` override, rewritten to `sm:text-h3`.
- `Caption`: `text-caption text-textSecondary`.
- `NavigationLabel`: `text-caption font-semibold uppercase tracking-kicker sm:text-small`.

Mapping for every raw size utility in `app/` and `design-system/` (about 100 sites, mostly `policy.ts`):

| Today | Becomes |
|---|---|
| `text-[11px]` (9 sites), `text-xs` | `text-caption` |
| `text-[13px]` (1 site), `text-sm` | `text-small` |
| `text-base`, `text-lg` | `text-body` |
| `text-xl`, `text-2xl` | `text-h3` |
| `text-3xl`, `text-4xl` | through `Heading` only |
| any `leading-*` next to a size | delete (the token carries leading). Keep `leading-none` only on single-line icon or label boxes that need it |
| `tracking-[0.04em]`, `[0.1em]`, `[0.12em]`, `[0.14em]` on uppercase text | `tracking-kicker` |
| `tracking-tight` on headings | delete (the token carries tracking) |

`.case-study-reading` alignment **(our call)**: delete its `p`, `li`, `.text-xs`, `h1`, `h2` and `h3` size and line-height overrides, so case studies use the global scale. Keep `max-width: 36rem`, the paragraph spacing and the 44 px link target. As a result, the case-study title grows from 40 to 64 px on desktop, and that is intended (one h1 size site-wide).

Hero tag pills and the name chip are exempt (section 7.4).

### 7.7 Gradient title (our call)

`editorialGradientTitlePolicy.gradientTextClassName` (5 uses) becomes solid `text-textPrimary`. Keep the policy key so callers do not change. Decorative gradient bars (`EditorialAccentMark`, policy.ts:165, 172) keep a `accentPrimary` to `accentSecondary` gradient.

### 7.8 Contrast unit test

Test tier: unit. File `app/config/colorContrast.test.ts` (under `app/`, so vitest collects it).

- Read `app/globals.css` with `fs` and parse the `:root` `--color-*: R G B` triplets with a regex. Do not duplicate the palette in TypeScript.
- Backgrounds: `background-page`, `surface`, `surface-elevated`.
- Body floor 7:1: `text-primary`, `text-secondary`.
- Muted floor 4.5:1: `text-muted`, `accent-primary` (links and kickers are text) **(our call)**.
- `accent-secondary` is not tested as text, because it is never used as text.
- Fail with a message naming the pair and the ratio. Add one negative case to prove the check fires: a known failing pair such as `#777777` on white must report < 4.5.

### 7.9 Builder check: settled calls

1. Rollout **(our call)**: all PRs stack onto an integration branch `design/porcelain-cobalt`. Main gets ONE merge at the end, after a full visual pass. Production never shows half-light, half-dark.
2. Border alpha **(our call)**: the "border alpha >= /70" rule covers `borderDefault` only. Accent borders (e.g. `policy.ts:428` `accentSecondary/50`, `accentPrimary/40`) keep their alpha, re-checked visually.
3. Bordered panels **(our call)**: panels on `bg-backgroundPage` (e.g. `projectSectionPolicy.panelBaseClassName`) become `bg-surface` (white), per goal G1.
4. Text tokens **(our call)**: `@theme` text tokens carry size and line-height only. Weight and tracking stay in Typography variants, so `text-h3` reuses (`policy.ts` :388, :457, :498) do not change weight.
5. Breakpoint sizes **(our call)**: breakpoint-prefixed sizes (`sm:text-base` etc.) map by the same table as base sizes.
6. Dimmed hero-card opacity 0.12 **(our call)**: the builder sets the floor at the visual pass using 1280 and 375 screenshots. Cards must stay visible.

## 8. What is left to the builder

- PR slicing. Suggested order: (1) tokens plus contrast test, (2) token collapse renames in `policy.ts` and components, (3) font and type scale, (4) hero scene, (5) `/design-system` page config. Keep renames apart from value changes where the size allows.
- The per-site judgement of "inset well" versus "card" for any `surface*` use not listed in 7.1.
- Exact alpha on the mesh accent wash, within 0.08 or less.
- Whether to put letter-spacing and weight inside the `@theme` text tokens or keep them as classes, whichever Tailwind v4.x in this repo supports.
- Updating `Typography.navigationLabel.test.tsx` and any snapshot or class assertions that break.
- Proposing behavioural tests: the `Heading` levels render `text-h1`/`text-h2`/`text-h3` classes, and `HeroScene` connectors carry the cobalt color.

## 9. Open risks

- The 1 px bump from 11 to 12 px (chips) and from 13 to 14 px (pill button) can overflow tight tiles or carousels. Check at 375.
- 64 px h1 on case-study titles can wrap to 3 lines at 375. That is acceptable unless it overlaps the hero image.
- Teal `#00776A` on `surfaceElevated` is only 4.60:1. It is a card accent, so never put it on an inset as text.

## 10. Verification

Run every check at **375 px** and **1280 px** wide.

Automated (smoke):

```
npm test 2>&1 | grep -E 'FAIL|passed|failed' | tail -n 40
npm run lint
npm run build 2>&1 | tail -n 40
rg -n "text-\[(11|13)px\]|font-heading|Lato|--font-lato|accentHighlight|glowViolet|glowCyan|surfaceMuted|borderMuted" app design-system
rg -n "text-(textPrimary|textSecondary|textMuted|accentPrimary|accentSecondary)/[0-9]" app design-system
rg -n "bg-clip-text" app
rg -n "color-scheme: dark|rgb\(0 0 0" app/globals.css
```

Every `rg` must return nothing.

Visual (behavioural), on `/`, `/work/pulseboard`, one `/work/[caseStudySlug]` page and `/design-system`:

| Check | 375 | 1280 |
|---|---|---|
| Page is porcelain, cards white with border and soft shadow, no dark panel anywhere | yes | yes |
| `h1` computed `font-size` | 48px | 64px |
| `h2` computed `font-size` | 32px | 40px |
| Body `p` computed `font-size` / `line-height` | 17px / 28.05px | 17px / 28.05px |
| No horizontal scroll (`document.documentElement.scrollWidth === innerWidth`) | yes | yes |
| Hero: cards white, accents only the 4 hexes, posters accent-filled with white word | yes | yes |
| Hero focus: connectors and tag pills cobalt, copy legible over the porcelain scrim | yes | yes |
| Kickers all cobalt, all 0.08em tracking | yes | yes |
| Case-study body follows the global scale | yes | yes |
| `/design-system` lists 9 color tokens and the 6-step scale, no removed names | yes | yes |
| Keyboard focus ring visible (cobalt on porcelain) on nav, buttons and hero cards | yes | yes |
