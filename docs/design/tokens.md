# DineOS design tokens (Phase 1)

Source palette: WEBSITE_PLAN.md §4. Brand name never hard-coded: read `brand.name` / `brand.full` from `src/config/brand.ts`.
Contrast checked against WCAG AA (4.5:1 body text, 3:1 large text/UI). Two adjustments to the source palette are flagged ⚠.

## Colour

| Token | Hex | Use |
|---|---|---|
| `navy-950` | #071A2B | Dark section bg, footer, text on light |
| `navy-900` | #0E3152 | Dark raised bg, mega-nav panel (dark) |
| `navy-800` | #10283D | Dark card / mockup surface |
| `blue-500` | #2583F7 | Accent: icons, focus ring, links on dark, large display text |
| `blue-600` | #1A6AD6 | ⚠ Primary button bg and link text on light (white on #2583F7 is ~3.9:1, fails AA; #1A6AD6 ≈ 5.2:1) |
| `blue-700` | #1557B0 | Primary hover/pressed |
| `electric` | #397EFF | Glows, gradients, chart highlight only (not text) |
| `sky-300` | #73B5FF | Accent text on dark (≈ 8:1 on navy-950) |
| `slate-50` | #F4F7FA | Light section bg |
| `white` | #FFFFFF | Light surface |
| `muted-400` | #8FA3B8 | ⚠ Secondary text **on dark only** (≈ 6.9:1 on navy-950; on white only 2.6:1) |
| `muted-600` | #52677D | Secondary text on light (≈ 5.8:1 on white) |
| `border` | #DCE5EF | Hairlines on light |
| `border-dark` | #1E3B57 | Hairlines on dark |
| `success` | #1F9D60 | Form success, "included" ticks (always with icon + word) |
| `danger` | #D93D3D | Form errors (always with icon + text) |
| `warning` | #C98A12 | "Placeholder" badges in specs |

Semantic aliases (CSS vars, switched per section theme `data-theme="dark|light"`):

| Alias | Light | Dark |
|---|---|---|
| `--bg` | white | navy-950 |
| `--bg-alt` | slate-50 | navy-900 |
| `--surface` | white | navy-800 |
| `--ink` | navy-950 | #FFFFFF |
| `--ink-2` | muted-600 | muted-400 |
| `--line` | border | border-dark |
| `--accent` | blue-600 | sky-300 |
| `--btn` | blue-600 | blue-600 |

Rule: buttons always `blue-600` bg + white text in both themes. Sections alternate dark/light; the page itself has no global dark mode toggle at launch.

```js
// tailwind.config.ts → theme.extend.colors
navy: { 950: '#071A2B', 900: '#0E3152', 800: '#10283D' },
blue: { 300: '#73B5FF', 500: '#2583F7', 600: '#1A6AD6', 700: '#1557B0', electric: '#397EFF' },
slate: { 50: '#F4F7FA' },
muted: { 400: '#8FA3B8', 600: '#52677D' },
line: { DEFAULT: '#DCE5EF', dark: '#1E3B57' },
success: '#1F9D60', danger: '#D93D3D', warning: '#C98A12',
```

## Typography
Inter via `next/font` (variable, `display: swap`), fallback `system-ui, sans-serif`. Numbers in tables/pricing: `tabular-nums`.

| Token | Size / line-height (mobile → ≥1024) | Weight | Tracking | Use |
|---|---|---|---|---|
| `display` | 40/44 → 64/68 | 700 | -0.025em | Homepage H1 only |
| `h1` | 34/40 → 48/54 | 700 | -0.02em | Inner page H1 |
| `h2` | 28/34 → 36/42 | 650 | -0.015em | Section titles |
| `h3` | 20/28 → 24/32 | 600 | -0.01em | Card / sub-section |
| `h4` | 18/26 | 600 | 0 | Small headings |
| `lead` | 18/28 → 20/32 | 400 | 0 | Hero/section intro, `--ink-2` |
| `body` | 16/26 | 400 | 0 | Default |
| `small` | 14/22 | 400 | 0 | Captions, table cells |
| `eyebrow` | 13/20 | 600 | 0.08em uppercase | Section kicker, `--accent` |

Max line length 68ch for body, 22ch for display.

## Spacing (4px base; Tailwind defaults)
4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128.
- Section padding Y: 64 (mobile) / 96 (md) / 128 (lg hero).
- Container: `max-w-[1200px] mx-auto px-5 md:px-8`. Prose: `max-w-[720px]`.
- Grid gap: 16 mobile, 24 desktop. Card padding 24 (32 on lg).

## Breakpoints
Tailwind defaults: `sm 640 · md 768 · lg 1024 · xl 1280`. Designed and checked at 360, 768, 1024, 1440.

## Radius
`sm 6` inputs/badges · `md 10` buttons · `lg 16` cards · `xl 24` mockup frames, CTA band · `full` pills/toggles.

## Shadows
```js
boxShadow: {
  card: '0 1px 2px rgba(7,26,43,.06), 0 4px 16px rgba(7,26,43,.06)',
  raised: '0 8px 32px rgba(7,26,43,.12)',
  mockup: '0 24px 64px -12px rgba(7,26,43,.45), 0 0 0 1px rgba(115,181,255,.12)',
  glow: '0 0 80px rgba(57,126,255,.35)',   // dark sections only, behind mockups
}
```

## Motion
- Durations: 150ms (hover/focus), 250ms (menus, toggles), 600ms (section reveal).
- Easing: `cubic-bezier(.2,.8,.2,1)`.
- Reveal: fade + 16px rise, once, staggered 60ms. Mockup parallax ≤ 24px.
- `prefers-reduced-motion: reduce` → no transforms, opacity only, no parallax, no auto-play.

## Focus & states
Focus ring: `outline: 2px solid #2583F7; outline-offset: 2px` on every interactive element (never removed). Disabled: 50% opacity + `cursor-not-allowed`. Hit targets ≥ 44×44.

## Icons
Lucide, 1.75 stroke, 20px inline / 24px in feature cards inside a 40px `rounded-md` tile (`bg-blue-500/10`, icon `--accent`). Decorative icons `aria-hidden`.
