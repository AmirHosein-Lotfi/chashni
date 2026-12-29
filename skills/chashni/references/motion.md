# Motion

## Curves, each with one job
| Curve | Job |
|---|---|
| `cubic-bezier(.76, 0, .24, 1)` | curtains, page transitions, big wipes |
| `cubic-bezier(.16, 1, .3, 1)` | reveals and entrances |
| `cubic-bezier(.2, .7, .2, 1)` | everyday interface: hover, cards, buttons |
| `cubic-bezier(.32, .72, 0, 1)` | sheets, drawers, menus |
| `cubic-bezier(.34, 1.56, .64, 1)` | a pop or a stamp, playful brands only |
| `cubic-bezier(.65, 0, .35, 1)` | loops that go there and back |
| spring, stiffness 46 / damping 11.5 | a heavy object that follows the scroll or the pointer |

## Timing scale
| What | Time |
|---|---|
| Press, first hover response | 100–150 ms, starts on pointer-down |
| State change, tab, tooltip | 150–300 ms |
| Menu, sheet, dialog, card move | 300–500 ms |
| Section or headline reveal | 700–1100 ms |
| The one authored moment (intro, hero) | up to 3.6 s in all, skippable |
| Ambient loops | 4 s and up |

- Leaving is faster than arriving (about 65%), on the same path.
- Stagger 30–60 ms per item, 300 ms in total at most (90 ms per line for a headline).
- Fast feedback and slow reveals live together: anything the visitor *asked for* is fast, anything the page *offers* may be slow.

## Tools
One-pager: CSS keyframes, IntersectionObserver, a small `requestAnimationFrame` loop. React: `motion`. Scroll story: GSAP ScrollTrigger, with Lenis on desktop. Object hero: three.js. Don't add a library for one fade.

## Animate the subject
The best motion on a page is small and belongs to the thing being sold. The coffee ripples, the ramen sways, the matcha turns, the glaze blooms, steam rises off the dish. Name keyframes after what moves: `coffee-ripple`, not `anim1`. If you can't name it after the subject, it is probably decoration.

## Springs and gestures
Use springs for anything a finger or pointer moves, curves for the rest.
- Default: no overshoot, settles in about .35 s (`motion`: `{type:'spring', bounce:0, visualDuration:.35}`). A little bounce (.2) only after a flick or for playful brands.
- Drag 1:1 with `setPointerCapture`, keeping the grab offset. Start after 10 px, so taps still work.
- Animate from the live value, so a second touch can catch it half-way. Never lock input while something moves.
- On release pass the velocity on and aim at where it would have stopped: `x + v / 1000 * d / (1 - d)`, `v` in px/s, `d = .998`. Then pick the nearest snap point.
- Past the end, resist: `(o * dim * .55) / (dim + .55 * |o|)`.
- Sheets and menus open from their trigger and go back into it.

## Rules
- Motion must show where something came from, answer an action, or carry the one brand idea. Otherwise remove it.
- One authored moment per page. Not every section fades up; many simply are there.
- Content is visible without JavaScript. Hide only what is still below the fold, by script, and add a failsafe.
- Animate `transform` and `opacity`; small, short `filter: blur`, `clip-path` and masks are allowed on a few elements. Never `width`, `height`, `top`, `margin`, and never `transition: all`. An accordion uses `grid-template-rows: 0fr → 1fr`.
- Nothing jumps: reserve heights before text or images change. Clicking a tab must not move the page.
- Real easing at both ends. No sudden stop, no reset when the pointer leaves: ease back.
- **Autoplay before scrubbing.** Scroll-scrubbed scenes only if they stay smooth on a mid-range phone, hold one idea and are short (a pin of 1.5–2.5 screens). Otherwise play at normal speed when in view.
- Scroll sets the goal, a spring does the moving. Physical objects never snap to the scrollbar.
- Loops stop when off screen or when the tab is hidden. Anything over 5 s can be paused.
- Hover effects sit in `@media (hover: hover)`. Touch gets a pressed state.
- Stagger loops with **negative** delays (`--delay: -2.1s`), so they never start together.

## Reduced motion
Not a global kill switch. A blanket `.01ms` rule can freeze things at their first frame or fire end-events early. Write the reduced form on purpose:
- Movement, parallax, scrubbing, autoplay and the intro: off. Show the **finished still frame**.
- Short opacity or colour changes (≤ 200 ms) stay, so state is still clear.
- JS checks `matchMedia('(prefers-reduced-motion: reduce)')` and listens for changes; React: `<MotionConfig reducedMotion="user">`.
- A blanket rule is acceptable only as a last net under these.

## Code notes
- React: import from `motion/react` in new projects; don't mix it with `framer-motion` in one tree. Exits need `AnimatePresence` + a stable `key`. `layoutId` for logo → header and thumb → page. Avoid `layout` on long lists.
- Server-rendered pages: the first client render must match the server's.
- `whileInView` with `viewport={{ once: true }}`. `useScroll` values through `useTransform`, not React state.
- GSAP: `ease: "none"` on scrubbed timelines, kill triggers on unmount, `ScrollTrigger.refresh()` after fonts load.
- Lenis: skip it on touch and with reduced motion; mark inner scroll areas `data-lenis-prevent`.
