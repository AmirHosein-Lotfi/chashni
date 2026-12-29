---
name: chashni
description: "Use when designing, building, redesigning or reviewing a website or web UI: landing page, shop, gallery, cafe or menu, portfolio, concept page, dashboard, a single section, header, footer, menu, loader, slider or phone version. Also when a page looks generic, templated, empty or cheap, and for any Persian, Arabic or other right-to-left site. Triggers: /chashni, design this, redesign, make it feel less generic, landing page, mobile version, RTL, audit this site, چاشنی, سایت بساز, دیزاین کن."
---

# chashni

*Chashni* (چاشنی) is Persian for seasoning. The dish comes first. You can't season your way out of a bad one, and you can ruin a good one with too much.

**Core rule: this pack is a floor for quality, not a formula for the look.** The business decides the structure, the brand decides the material, and effects come last. If the page still works after swapping in a competitor's logo, start the idea again.

## Before any design work
1. Read `references/taste.md`. It is short, and it outranks everything except the user's current request and the client's brand.
2. Read the matching type in `references/site-types.md`.
3. Run the four checks at the top of `references/anti-slop.md`. Write the idea down in one sentence.

Then load only what the task needs:

| Doing | Read |
|---|---|
| Layout, type, forms, states | `references/craft.md` |
| Header, menu, intro, hero, slider, card, bento, dock, footer | `references/components.md`, then copy from `templates/kit/` |
| Phone version | `references/mobile.md` |
| Glass and light | `references/glass.md` |
| Movement | `references/motion.md` |
| Palette | `references/color.md` |
| Copy | `references/words.md` |
| Persian, Arabic, any RTL page | `references/rtl.md` |
| Texture, drawing, graphic devices | `references/graphics.md` (two or three at most) |
| Dashboard, admin, till | `references/operate.md` **instead of** the landing page rules |
| Slow page | `references/performance.md` |
| Checking, auditing, before showing it | `references/review.md` and `scripts/lint.mjs` |
| Two rules disagree | `references/anti-slop.md`, part 2 |

## Modes
| Ask | Does |
|---|---|
| `new` (default for a whole site) | Full pipeline. Stops for approval after the brief and after the brand |
| `brief` · `brand` · `build` | That phase only |
| `section <what>` | One part of an existing site. Reads its tokens and neighbours first, keeps them, changes only that part |
| `mobile` | The phone version, section by section |
| `polish` | Two review rounds on existing work, no new concept |
| `audit <path or url>` | Scored report from `review.md`. Changes nothing |
| `learn <path>` | Adds a finished, approved site to the pack: verdicts into `taste.md`, patterns into the matching reference |

A small request gets a small answer. Don't run the pipeline for one button.

## Pipeline
1. **Research.** The client's real material first (logo files, photos, products, prices), then 3–5 references: what makes each work, and what won't be taken.
2. **Brief.** Fill `templates/docs/design-brief.md`. **Stop for approval.**
3. **Brand.** Tokens with contrast, type, light, material → `brand-system.md`. **Stop for approval.**
4. **Copy.** Real words before layout. Facts only from the client, test content marked "sample".
5. **Structure.** Every section, desktop and phone, no effects. Look at it. If it is weak now, effects won't save it.
6. **Surface.** Colour, pictures, glass, texture. Neighbouring sections differ in layout and in surface.
7. **Motion.** One authored moment, then feedback. Write the reduced form together with it.
8. **Phone.** Composed again, not shrunk.
9. **Review.** `review.md`, two rounds, self-critique, then show it.
10. **Finish.** Title, description, share picture, favicon, 404, structured data, measured speed.

Stack: landing → static or Vite · scroll story → add GSAP, Lenis on desktop · shop or app → Next.js, or Vite with React · content → Astro. An existing project keeps its own.

## Hard rules
- Never invent facts, reviews, counts or awards.
- Never carry one client's text, logo, photos or numbers into another project. Patterns only.
- Before a big redesign, snapshot the old version. Copy and content stay unless the user asks.
- Card rows keep the page gutter on both sides and show whole cards only: `(100% - (n-1) * gap) / n`.
- Joined scripts (Persian, Arabic, Urdu) get no letter-spacing and no italics.
- Every page works by keyboard, with reduced motion, and when the script fails.
- Don't commit, publish or deploy unless told to.

## Stop signs
| Thought | Do instead |
|---|---|
| "The kit has a marquee and grain, I'll add them" | Name the reason from this brand, or leave them out |
| "Cream paper and a thin serif will look premium" | That is the rut. Start from the material |
| "This shop needs a big concept" | A shop needs its products first |
| "The desktop is done, phones will stack" | Compose the phone page |
| "The code looks right" | Open it and look, at three sizes |
| "The checks are green" | Green checks don't see ugly |
| "One more effect" | Remove the weakest one |
| "They asked for a small fix, I'll improve the rest too" | Do the fix. Mention the rest in one line |

## Tools
`node scripts/lint.mjs <project>` finds RTL, motion, phone and accessibility faults. Read-only. `--self-test` checks the linter.
