# Craft: the numbers

The quality floor. Deviate on purpose, never by accident.

## Contents
Layout · Spacing · Type · RTL · Colour · Radius · Shadow · Icons · States · Forms · Navigation · Layers · Accessibility

## Layout
- One page wrap: `min(1280px, 100% - 2 * gutter)`, gutter `clamp(18px, 4.5vw, 56px)`. Everything shares its edges, including the header's contents.
- Section = one frame: `min-height: 100svh`, content sized from what is left after the header. Size big type with `min(vw, svh)` so short laptops still fit.
- Squint test: blur the screen. One thing must win, a second must follow, the rest must be quiet.
- Skeleton test: remove colour and pictures. If the skeleton is the usual centred stack + three cards, change the skeleton.
- More space above a heading than below it. Related things 8–12px apart, groups 24–40px, sections 96–160px (phones 64–96).
- Cards only for things that are separate objects. Never a card inside a card.
- `min-width: 0` on grid and flex children that hold text or a slider. Grids: always `minmax(0, 1fr)`, also for a single column. An `auto` column grows with the slider inside it, and the phone zooms the whole page out.
- **Card rows:** keep the page gutter on both sides (never less than the gap), show whole cards only, width `(100% - (n-1) * gap) / n`.

## Spacing
Scale: 4 8 12 16 24 32 40 48 64 80 96 128 160. Off-scale only for optical fixes, with a comment. In a panel use three named gaps: inside 12, block 24, section 40.

## Type
| Role | Size | Line height |
|---|---|---|
| Display | `clamp(2.6rem, min(8vw, 13svh), 6rem)` (a single giant word may go larger) | 1–1.1 Latin, 1.15–1.3 Persian and Arabic |
| H2 | `clamp(2rem, 4.4vw, 4rem)` | 1.15 Latin, 1.25 Persian and Arabic |
| H3 | 1.25–1.75rem | 1.4 |
| Body | 1rem–1.125rem, never under 16px on phones | 1.5–1.6 Latin, 1.8–1.95 Persian and Arabic |
| Small | 0.8125rem minimum for reading, 0.75rem for a count or tag | 1.6 |
- At most 5 sizes on a page and a clear jump between them (ratio ≥ 1.25, landing ≥ 1.33).
- Measure 45–75 characters. `text-wrap: balance` for headings, `pretty` for paragraphs.
- Numbers that change or line up: `font-variant-numeric: tabular-nums`.
- Latin tracking: display −0.01 to −0.04em, uppercase labels +0.05 to +0.16em, body 0.

## Persian, Arabic and other joined scripts
Read `rtl.md`. In short: letter-spacing 0, no italics, more line height, and padding on every mask.

## Colour
- Roles: page, raised surface, ink, soft ink, line, brand, one accent. See `color.md` for palettes.
- Pick a strategy and say it in the brief: **Restrained** (brand ≤ 10%), **Committed** (30–60% of the page), **Drenched** (whole sections). Restrained cream is not the default.
- Soft text is the ink mixed towards the surface it sits on, not grey. On a coloured surface use a tint of that colour.
- Contrast: text 4.5:1, large text and controls 3:1, placeholder 4.5:1. Check text over photos at the worst spot.
- Give the palette a real light–dark range: at least one surface under 25% lightness and one over 92%.
- Dark sections: raise by lightening the surface, lower chroma a little, drop most shadows.

## Radius
- Outer = inner + padding. A 28px card with 12px padding holds a 16px picture.
- Scale: 8 12 16 22 28 36 48, and full for pills. Bigger surface, bigger radius. `corner-shape: squircle` where supported.
- Sheets fixed to the bottom round only the top corners.

## Shadow
- One light, from above. Offset plus blur, tinted with the surface's dark hue: `0 18px 40px -28px rgb(58 29 10 / .45)`. Never black at high alpha, never a glow by default.
- Two layers for objects: a tight contact shadow and a wide soft one. Cut-out products get `filter: drop-shadow()`, so the shadow follows the shape. Give the box room so the shadow isn't sliced.
- Border **or** shadow on a card, not both by habit. Photos may take a 1px inset line at 8–10% ink.

## Icons
- One family, one stroke (1.5–1.7px at 22–24px), `currentColor`, joins that match the typeface. No emoji as icons.
- Label anything that isn't universal. Icon-only buttons need `aria-label`.

## States
Every control: rest, hover, focus-visible, pressed, disabled, loading. Every list: loading, empty, error, partial, full. Every action: success.
- Loading: skeleton with the shape of the real content. A button shows progress in its own label. Wait 300ms before showing a spinner.
- Empty: say what will be here and offer the one next action. "No results" is a different state from "nothing yet".
- Error: what happened, what to do, one retry. Keep what the person typed.
- Success: name the thing. Toast 3–5s, `role="status"`. Undo beats "are you sure?" when it can be undone.
- Disabled: say why, next to it.
- Test with the longest name, a missing image, 0, 1 and 200 items.

## Forms
Label above (4–8px), field 44–52px high, 16px text, 16–24px between fields. Right `type`, `inputmode`, `autocomplete`. Validate on blur, errors under the field and linked with `aria-describedby`, focus goes to the first error. Ask only for what is needed now.

## Navigation
- At any moment: where am I, where can I go, how do I get back. Mark the current page with more than colour, plus `aria-current="page"`.
- Desktop 3–7 items. Phone: a bottom bar of 3–5 labelled items, or a sheet if there are more.
- Anchors stop in the right place: `scroll-margin-top` = header + breathing room. A full-frame section already has that room in its padding, so there it is 0, or a strip of the last section shows.
- State worth sharing (filter, tab, product option) lives in the URL.

## Layers
Named z-index only: `--z-raised 1, --z-dock 40, --z-header 50, --z-overlay 60, --z-sheet 70, --z-toast 80, --z-intro 100`. No 9999.

## Accessibility
- Native elements first. A visible `:focus-visible` ring with offset. Skip link. One `h1`, headings in order.
- Targets 44×44, 8px apart. Extend small links with a pseudo-element.
- Dialogs: focus in, trap, Escape, focus back. Hidden panels are `inert`.
- Motion that starts by itself and lasts over 5s can be paused. Everything has a reduced-motion form (`motion.md`).
- Never block zoom.
