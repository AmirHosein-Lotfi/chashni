# Performance

Lighter without removing anything and without losing picture quality. Smooth on a mid-range Android phone, with the effects still there.

**Targets:** LCP < 2.5s, INP < 200ms, CLS < 0.1, 60fps while scrolling, first load ≤ 200KB of JS (gzip) on a landing page, ≤ 1.5MB of pictures before scrolling.

## Pictures
- AVIF or WebP at 640, 1080, 1600, 2200 with `srcset` + `sizes`. Quality 78–84 for photos. Compare at 100% on skin, metal and dark gradients before accepting.
- `width` and `height` always. The hero picture has `fetchpriority="high"` and is not lazy; the rest `loading="lazy" decoding="async"`.
- Never enlarge a small source with CSS. Upscale it properly or show it smaller.
- Video: muted, `playsinline`, a poster, two sizes, no sound track, paused off screen.

## Fonts
Self-host variable `woff2`, one file per family, preload only the one in the hero, `font-display: swap` with a matched fallback (`size-adjust`). Don't depend on a font CDN; in some countries it is slow or blocked.

## Rendering
- Only `transform` and `opacity` in loops. `will-change` only while moving; on zoomed text it blurs.
- Pause everything off screen (IntersectionObserver) and in hidden tabs. A covered sheet moves away so its canvases stop.
- One `requestAnimationFrame` loop per page, passive scroll listeners, no layout reads after writes.
- `content-visibility: auto` with `contain-intrinsic-size` for long lists, not for sections with anchors above them.
- Live blur is the most expensive thing on the page: few, small, none inside scrolling lists.
- React: scroll values never go through state; keep the header's state inside the header.

## WebGL and canvas
- Pixel ratio 1.5–2 at most, lower first when frames drop, never remove the object.
- Render at the size shown. Stop when the picture stops changing.
- Handle `webglcontextlost`: phones take the context away in the background. Always have a CSS or image fallback under the canvas.
- Load after the first paint.

## Hosting
Some visitors sit behind blocked or slow networks. No dependency on a third-party CDN, font or map at first paint. Test with those hosts blocked. Cache hashed assets for a year.

## Measure
Lighthouse on the built site, phone profile. In DevTools: 4× CPU slowdown and record one full scroll. State the numbers; never write "optimised" without them.
