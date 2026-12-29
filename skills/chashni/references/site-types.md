# Site types: structure before style

Choose the type first. It decides the skeleton, the density and how far the concept may go. Then `taste.md` and the brand decide the look.

| Type | Mode | Freedom |
|---|---|---|
| Shop, many products | Persuade and find | Structure fixed, grids and surfaces free |
| Fine or high-price objects, no checkout | Persuade | Calm structure, light and photography lead |
| Single product | Persuade | The object leads everything |
| Practice, course, clinic, teacher | Persuade | High, few photos needed |
| Cafe, restaurant, menu | Do and feel | The menu is a tool, the rest is mood |
| Concept or proposal page | Experience | Highest |
| Software product landing | Persuade | Real screens, one grammar |
| Panel, dashboard, till | Operate | Lowest, see `operate.md` |
| Article, journal, docs | Read | Type and measure lead |

## Shop
Order that works: **hero with a product and search → categories → new or in stock now → one offer → a second mood (dark or coloured) for one category → brands → how buying works → footer.** FAQ only if the client has real questions.
- The visitor must see products, prices and a way to add to the bag within the first two screens. If a stranger cannot say "this is a shop" in two seconds, it fails.
- Category grid: a bento. One 2×2 tile, one tall tile, the rest single, and a last "everything" tile. Each category gets its own tint **and its own moving pattern taken from the product** (rings of a falling drop for serum, ribbons for scent, wiped swatches for make-up). Products fan out on hover.
- Product shelf: 4 columns, one double-size card, one help card ("Not sure which one?"). Filters are chips with counts, plus sort.
- Card: whole product on a tinted ground (`mix-blend-mode: multiply` removes a white packshot background), brand, name on at most 2 lines with reserved height, price with tabular digits, one add button. Options (shade, volume) are chosen on the card.
- Adding to the bag: the item flies to the bag, the count pops, the drawer does not force itself open.
- Sold out, discount and "coming soon" are designed states, not afterthoughts.
- Photos belong to products. Don't use them as wallpaper.

## Gallery of precious things
Order: **one full photograph with name and two actions → who it is, in one paragraph → rooms (one piece per frame, photo on one side, few words on the other, sides alternate) → a detail slider → visit or ask → footer platform.**
- A piece per frame. The object is seen first, explained second, asked about third.
- No price or a "price on request" if that is how the client sells. The action is a conversation: a pre-filled message that names the piece.
- Loupe or zoom on the piece page. The detail card slides over a tall photo on phones.
- Name stones, weights and materials only as the client confirmed them.

## Practice and teaching
Order: **a sentence to feel → the method shown, not listed → ways to join (tabs over one drawn scene that changes) → a pause → upcoming dates → the teacher → journal → footer.**
- With few photos, read "When there are few photos" in `graphics.md`: one object, drawn scenes, light. This is for this type only. Don't carry it into shops.
- Price, date, place and capacity are plain text near the action.

## Cafe and restaurant
- The menu opens in one tap and works with one thumb. Sections stick, tapping one lands exactly on it.
- Hall and takeaway are different flows. Don't ask a seated guest for an address.
- An open/closed state that really blocks orders. Two-line descriptions of equal height, so switching tabs does not move the buttons.
- Small drawn illustrations per category (`motion.md`), not one stock photo style.

## Single product
- The object is the hero, the diagram and the finale. One angle change per section.
- Long buy bar that stays, one price, one button.

## Concept or proposal
- Context first, then the argument, then the design. Bilingual if the audience is.
- An intro is allowed here. Devices from `graphics.md` may be used more freely.

## Software landing
- Rejected again and again: slogans over floating dashboards, invented mock UI, text beside a fake receipt, a pinned tour nobody can skip, numbered sections, every section the same box on the same colour.
- What works: the wordmark as hero, one line that says what it does, **real screens** captured at 2× from the running product with sample data labelled as such, one statement and one stage per section, and variety in surface (paper, full-bleed tint, dark band) and composition from section to section.
- Peek: let about half of the next stage show under the hero so people know to scroll.

## Rules for all types
- 6–8 sections. Each has one job a visitor would name. Cut the section whose job you cannot say in five words.
- No two neighbouring sections share both layout and surface.
- Never invent facts: numbers, reviews, awards, dates. Test content is labelled as a sample and listed for the client.
- Inner pages get the same care: shop index, product, about, contact, 404, empty bag, sign-in. List them in the brief.
