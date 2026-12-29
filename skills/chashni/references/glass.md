# Glass and light

Glass is the easiest thing on this list to make cheap. In React, [glisse](https://www.npmjs.com/package/glisse) does real refraction. Without React, use `.glass` in `templates/kit/kit.css`.

## When it is right
- On things that float over content: header, menu, dock, slider controls, a card over a picture, the footer platform, one or two buttons.
- **Something must be behind it.** Glass on plain paper is a grey box. If the ground is plain, bring your own: a photo, a moving wash, a pattern, or fine rays that turn slowly behind a button.
- Not for body cards, tables, forms, or anything holding long text.

## What makes it look real
1. **Refraction at the rim**, not only blur. `glisse` does it: site-wide `--lg-glass-bend: 2.4; --lg-glass-dispersion: 1`, header depth `.95`, sheets `.55`, small clear lenses `.8`.
2. **A lit edge** that follows a light: bright on top, dim below, with a trace of split colour (`.prism`, a conic gradient masked to a 1.6px ring).
3. **Light inside** that answers the pointer: a soft radial at `--x --y`, hover only.
4. **Lift:** a wide, soft, tinted shadow below.
5. **Thickness by size:** bigger surface = heavier frost and less transparency. Bar about 30% tint with 9px blur, open menu about 62%, footer platform about 4% over a solid colour.

## Recipes that were approved
| Part | Values |
|---|---|
| Header pill | height 56–60, radius 999, tint .3, blur 9px, saturate 1.9, depth .95 |
| Menu sheet | radius 28, tint .62, grows from its button (`transform-origin` at the trigger), 10px below the bar |
| Card over a scene | radius 34, tint .56–.64, 28px from the window's corner, width about 404–430 |
| Tabs over a scene | radius 999, 6px padding, thumb of brighter glass that slides |
| Footer platform | radius 36, tint .04 on a solid brand colour, `--lg-saturate: 1` (more turns dark red into tomato) |
| Phone cards | tint .86–.92 and **no backdrop-filter**: same look, far cheaper |

## Rules
- Never light glass on light glass. Never glass inside glass.
- Text on glass: weight 500+, 4.5:1 against the *worst* background that can pass behind it. If page text slides under the header, raise the tint to .8 or more, or fade the content out at the edge.
- Don't fade a glass element or its parent with `opacity`: it becomes the backdrop root and the glass goes blank mid-fade. Move it with `transform`.
- Don't clip it with `clip-path` or an `overflow: hidden` wrapper; set `border-radius` on the glass itself.
- `glisse` CSS is unlayered and sets `position: relative`, so it beats Tailwind's `absolute`. Restore it: `.lg-glass.absolute { position: absolute }`.
- At most 3–4 live backdrop surfaces on screen. On phones 1–2.
- Always write both `-webkit-backdrop-filter` and `backdrop-filter`, with a readable background colour if neither works.
- `prefers-reduced-transparency` and `prefers-contrast: more`: tint .95, no blur.

## Light without glass
- Leaf or window shadows in two depths, swaying slowly on paper.
- Caustics under a clear object, rainbow only at the edge.
- Lacquer or liquid as a WebGL ground: slow, low contrast behind text.
- A sweep of light across things at random was rejected. Light needs a source: the pointer, the scroll, the sun in the scene.
