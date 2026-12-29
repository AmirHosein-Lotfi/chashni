# Mobile

Most visitors come from Instagram on a phone. Design the phone page on its own, section by section. Scaling the desktop down was rejected every time.

## Method
1. For each section ask: what is the one thing here on a phone? Draw that first.
2. Pick a form for it. Don't stack the desktop columns by default.
3. Fit it in one screen between the header and the dock.

| Desktop | Phone |
|---|---|
| Bento 4×N | 2 columns, first tile full width, last tile a thin "all" bar |
| Shelf grid | One whole card at a time, centred, swipe, bars that follow the finger |
| Text beside picture | Picture full width, words on its lower third or a card sliding over it |
| Card over a scene | Three rows: scene, tabs, words |
| Definition list | 3 columns with thin dividers, label over value |
| Hover menu with pictures | Bottom sheet, 24px text, 44px rows |
| Header links | Dock of 3–5 |
| Three text buttons | Three tall icon buttons in one row |
| Wide footer | Contact row, 2-column index, wordmark |

## Numbers
- Breakpoint around 760px for layout, 1020px for header links. Check 320, 360, 390, 430, 768, 1024, 1366×768, 1440×900.
- Gutter 18–20px, 10px for big rounded windows and cards.
- Body 16px, inputs 16px or iOS zooms. Titles about `7.7vw`, giant word about `25vw`.
- Targets 44px, primary actions in the lower half, buttons full width when alone.
- Picture corners 24–30px, squircle where supported.

## Heights that don't jump
- What a sheet must **cover**: `100lvh`. What the content must **fit in**: `100svh`. `100vh` only as a fallback line above them.
- Long scroll stories: measure the height once and keep it until the phone turns (`--vh`), or everything shifts as the browser bar hides. Canvas stage a little taller (+160px).
- `padding-bottom: calc(dock + env(safe-area-inset-bottom))` and `viewport-fit=cover`.

## Touch
- `touch-action: manipulation` on buttons, `pan-y` on things you drag sideways, `overscroll-behavior: contain` on sheets.
- Gate hover with `@media (hover: hover)`. Give pressed states instead (`scale(.97)`).
- Snap one section per swipe only on short shop homes, and never when a section can be taller than the screen.
- Controls near the top edge need real space: a transparent layer over them was why taps failed before.
- Check that floating buttons cover no text, price or form field at any scroll position.

## Weight
- Swap heavy glass for near-opaque tint (`glass.md`). Fewer particles, device pixel ratio capped at 1.5–2, blur on text off.
- No sideways scroll: `overflow-x: clip` on the body, and find the real cause.
- A white strip on the left in RTL is an element overflowing: find it with `document.querySelectorAll('*')` and rects under 0.
