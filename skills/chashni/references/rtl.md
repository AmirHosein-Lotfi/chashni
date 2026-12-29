# Right-to-left: Persian, Arabic, Urdu

Most design advice is written for Latin type, and following it breaks these scripts. This file wins over `craft.md` on RTL pages.

## The page
- `<html lang="fa" dir="rtl">` (or `ar`, `ur`). Set it on the root, not on a wrapper.
- Logical CSS only: `margin-inline-start`, `inset-inline-end`, `text-align: start`, `border-start-start-radius`. In Tailwind `ms- me- ps- pe- start- end- text-start`.
- `transform` is **not** logical. Moving "forward" is negative X. Keep the sign in a variable: `--x: 1` and `[dir="rtl"] { --x: -1 }`, then `translateX(calc(5px * var(--x)))`.
- `scrollLeft` runs from 0 to **negative** numbers in RTL. Use `Math.abs()` for progress, and multiply targets by −1.
- `transform-origin`, gradients, `background-position` and `clip-path` don't flip either. Check each one.
- Mirror icons that mean direction (arrows, back, send). Don't mirror clocks, logos, media controls or things that show an object.

## The letters
- **Letter-spacing is always 0.** The letters are joined; tracking tears them apart. Emphasis comes from weight, size and colour.
- No italics. The script has none, and a synthetic slant looks broken.
- More line height than Latin: 1.15–1.3 for display, 1.8–1.95 for body.
- Masks cut off dots and tails. Any `overflow: hidden` line reveal needs `padding-block: .08em .16em`.
- Never split a word into letters to animate it. Animate words, lines, or a clip that opens from the right.
- Don't let an object rest on a dot. One dot more or less is another letter (ب پ ت).
- Uppercase doesn't exist, so an uppercase label style has no equivalent. Use weight or colour.

## Persian text
- Use the half-space (ZWNJ, `U+200C`): «می‌شود», «خانه‌ها», not «می شود».
- Use «ی» and «ک», not the Arabic «ي» and «ك». Quotes are «».
- Persian digits in Persian text: ۱۲۳. `toLocaleString('fa')` does it.
- Inputs accept Persian, Arabic and Latin digits. `\d` matches only Latin, so normalise before validating.
- Money: number, then unit, with the separator «٬».

## Mixed lines
- Phone numbers, codes, handles and prices with Latin digits go in `<bdi>` or `dir="ltr"`, or the punctuation jumps to the wrong side.
- Give each script its own face, declared with `unicode-range` or a class. One face faking the other always shows.
- Latin beside Persian usually needs 0.92–0.96em to look the same size.
- A bilingual headline is two real sentences with the same rhythm, not a slogan and its dictionary translation.

## Faces that work
Body: Vazirmatn, Estedad, Noto Sans Arabic. Posters and display: Lalezar. All open licence. Estedad and Vazirmatn are variable, so one file covers every weight. Self-host them.
