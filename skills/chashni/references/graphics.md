# Graphics

A shelf, not a checklist. Take two or three devices that this brand earns, and none by default.

## Where a graphic comes from
Look at the client's own world first: the shape in the logo, the way the product moves, the tools, the street, the process. A pattern taken from how a serum drops belongs to that shop. A blob belongs to nobody.

## Devices
| Device | Earned by | Watch out |
|---|---|---|
| **Pattern from the product**: rings, ribbons, wipes, grains drawn from how the thing behaves | Shops, categories | One per category, slow, behind the product |
| **Wordmark in the material**: the name across the footer, cast in the site's own stuff | Almost any brand | Once |
| **Small drawn illustrations**, animated: steam, ripple, pour | Menus, processes | Draw the real item. One stroke weight |
| **Colour per word** in a headline | Playful retail | At most one headline |
| **Schematic map** of the real street | Places | Say that it is schematic |
| **Day and night** that change the mood, not just invert | Hospitality | Both need design |
| **Object hero** in 3D, or cut out and lit | One strong product | Whole object, real shadow |
| **One living object** that travels the page and changes role | Calm sites with few photos | Never in a shop. See below |
| **Scene that answers a choice**: pick a row, the picture changes | Options, routes, plans | The words must work alone |
| **Scroll as time**: sun, season, shift | Trips, days, places | One idea, short |
| **Marquee** | A real list: brands, menu | One per site, can be paused |
| **Film grain** | Night, film, print concepts | Under 6% |
| **Mono labels and dossier look** | Archives, real codes | Not as a costume |

## When there are few photos
The graphics can carry the page:
1. **One protagonist.** A single physical object lives through the page. Effects that belong to one object read as a story; separate effects read as decoration.
2. **The motion is the message.** Take it from the client's method. If you can't explain a movement in one sentence about the client, cut it.
3. **One light.** Fix its direction once. Shadows, rims and reflections all obey it. This is most of the difference between real and fake.
4. **The room is real too.** Give the object something to stand on and something to reflect.

Choose the protagonist from the subject: steam for tea, a bead of glaze for ceramics, a lantern for a night bar.

## Drawing on canvas
- Make a scene a pure function of `{ t, progress, choice, pointer }`. Then it can be scrubbed, frozen for reduced motion, or drawn at any moment.
- Engraved lines: draw each line twice, dark, then light 2px lower.
- Distance: fade silhouettes towards the sky colour, with mist between the layers.
- Piles and powders: thousands of small grains, darker at the far side from the light, a few bright ones on top.
- Grain at 2% hides banding.
- `ctx.filter` is missing in some Safari versions. Check before relying on it.
- Keep the `h1` as real HTML, and paint over it only once the canvas is ready.

## Pictures
- One light, one grade, one distance family across the site. Pictures that don't match look like stock even when they aren't.
- Missing a portrait? Leave a designed, labelled empty frame. Never a generated face.
