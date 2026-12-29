# Components: approved behaviour

Working versions of the starred ones are in `templates/kit/` (plain HTML, CSS and JS, RTL). Copy, then restyle with the brand's tokens and material. Never ship the kit's default look.

## Header ★
- Floating pill, 12–16px from the top, same edges as the page wrap or centred and narrower. Logo is the drawn vector.
- States: clear over the hero → glass after the first scroll → away when the footer is a third in view → back on the way up. Leaving 420ms `(.68,0,1,.28)`, returning 620ms `(.32,.72,0,1)`. Same path both ways, `transform` only, and `inert` while away.
- Two schools, choose by site: *stays* (shop: the bag must be reachable) or *tucks on scroll down* (story sites, after 60% of the first screen, with a 3px threshold so it doesn't jitter).
- On a dark section the text turns light (watch `[data-dark]` sections with an IntersectionObserver).
- Phones: logo, one action, menu. Raise the tint.

## Menu ★
- Desktop: opens on hover with intent, 70ms to open and 220ms to close, so crossing the gap doesn't lose it. A click on the open button keeps it open.
- Grows out of the button, contents follow with 30–40ms steps. A picture beside the list changes with the item under the pointer; load those pictures on first intent.
- Phones and keyboards: tap or Enter. Escape closes and returns focus. Tapping outside closes. The rest is `inert`.

## Loading intro ★
- The mark is drawn or gathers from the brand's material → becomes the wordmark → flies to the header's logo as the curtain opens onto the hero. 2.4–3.6s in total.
- Plays before the framework loads (inline script in `<head>`), so there is no flash of the page.
- **Only** on the home page, once per session, not from inner pages, not with reduced motion, not in a background tab, not with a `#hash`.
- Any scroll, key or tap runs the rest at 3×. A failsafe removes it whatever happens.
- A progress number is allowed only if it is real progress.

## Hero
- One frame, one message, 1–2 actions, one visual that could belong to no one else.
- Shop hero: search and a live product showcase with stock and price. Gallery hero: half photo, half words; on phones the photo is full and the words sit on its lower third.
- Autoplaying showcase: 4.6s, a thin timer line, pauses on hover and focus.

## Slider ★
- Native scroll-snap underneath, so swipe and trackpad feel right. Mouse drag on top, with release velocity. Arrows on desktop, thin bars on phones that stretch 1:1 with the finger.
- The active picture is centred and whole. Neighbours are fully visible or fully hidden, never half. Loops from the last to the first.
- Captions only when they carry data (name and price of a piece).

## Product card ★
See `site-types.md` (shop). Reserve the name's height so buttons line up. Hover: picture 1.03–1.06 or a second photo, card lifts 2px. Whole card is the link; the add button is separate and 40–44px.

## Category tile ★
Tint + own pattern + cut-out products in a fan (`--k` −1, 0, 1). Hover opens the fan 45ms apart. Name top start, arrow top end. The pattern moves only while the section is on screen.

## Product page
- Desktop: gallery on one side, sticky facts on the other. Phones: a tall photo, then the facts card slides up over it; the picture stays while you read.
- Buy bar appears when the main button leaves the screen.
- Facts in a table, not in prose. Similar items at the end, never the same item.

## Stacked sheets
Sections as sheets with 48px top corners (30px on phones). The read one sticks and dims to 45% while the next slides over it; corners flatten when it lands. Move fully covered sheets off screen so their loops stop. The anchor id goes on the wrapper, not on the sticky sheet.

## Scene window
A rounded window (radius up to 52px, 10–26px from the edges) holding one drawn or photographed scene, with a glass card in the bottom start corner. On phones: picture, tabs and words as three rows, nothing on top of the picture.

## Dock (phones) ★
Floating glass bar, 62px, 12px from the edges, above the safe area, 3–5 labelled items. The lit drop slides to the section on screen with a small overshoot. Hides while the keyboard is open.

## Footer ★
- Make it the ending. A short closing line, one action, a compact index, contact, then the wordmark across the whole width in the site's material (bent by a glass drop, cast in lacquer with a reflection, rising letter by letter under a glass platform).
- Fits one frame. On phones: three contact buttons, a two-column index with 50px rows, the wordmark.
- Different colour world from the section before it.

## Buttons
- One primary per view. Pill, 50–58px on landing pages, 44px in panels, text weight 500–700.
- Hover lifts 2px or moves the arrow 4–5px left. Press `scale(.97)` at once. The label says verb + object.
- When state changes (added, saved), the button changes together with the motion it causes, not after it.

## Text reveal
Lines rise out of a mask 60–90ms apart. Once per heading at most, and not on every section.
