# Panels, dashboards, tills

For screens people work in every day. Calm, fast, the same thing in the same place. The landing page rules (one frame, giant type, intros) do **not** apply here.

## Look
- One family, one main text size (14.5–16px), weight 500–600, headings only a little larger. Sizes in `rem`.
- About seven colours: page, raised, ink, soft ink, brand, brand bright, stage. Red only for loss, deletion and errors. Green only for real success. Everything else is said in words.
- Hierarchy from space and weight. Few lines, few frames, no gradient cards, no coloured side stripes, no big-number hero by habit.
- Three gaps down the page: 12 inside, 24 block, 40 section.
- Dark or light follows where it is used: bright shop counter → light, evening bar → dark.

## Layout
- Title at the start. **One filled button per page**, at the end of the first row. Rare actions behind "More" or the row's "⋯".
- Table: one line above it (heading, search, tools, add), states with counts under it, totals in the last row under their own columns. Text aligns to the start, numbers line up with tabular digits.
- A row is one line that opens when pressed. A mark on a row is one word.
- Boxes side by side are equally tall and their contents start on the same lines.
- "Needs attention" is one card: what, how much, what to do. Not badges spread around.
- Finished things don't mix with active ones; open on what is active.

## Dialogs
- Title at the start, one ✕ (40–44px) at the end. Footer at the end edge: secondary, Cancel, primary last.
- The main button names the act ("Save", "Delete item"), never "OK" or "Confirm".
- Escape, backdrop and ✕ close it; unsaved input asks first.
- Phones: a bottom sheet with full-width buttons in the same order.
- Can be undone → do it and offer Undo. Cannot → a dialog that names the thing and the result.

## Inputs
44px high, 16px on phones, digits normalised, a disabled submit says why. Quantity: "+" at one end, the number, "−" at the other, same on every screen. Lists that open use the product's own style, not the browser's.

## Navigation
Desktop sidebar holds everything; phone bar holds 3–5 plus "More" that opens the rest. Nothing reachable on desktop may be missing on a phone. Sub-pages appear under their parent only while you are there. Counter screens get their own fixed frame and big targets.

## Motion
150–250ms, state changes only. No page-load choreography. Skeletons, optimistic updates, label change on the pressed button.

## Words
Like someone who works there would say it. One short sentence; a second only for what to do next. No system words ("server", "payload", "entity"). Money, stock and deletion are always stated exactly.

## Charts
Direct labels before legends, one highlight colour, no 3D, no pie beyond 3 parts, a table view for exact values.

## Defence against real use
Long names, zero data, 10,000 rows (virtualise), slow network, lost connection, two people editing, no permission, expired session. Design each state (`craft.md`).
