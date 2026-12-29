<p align="center"><img src="media/wordmark.png" width="640" alt="chashni, in Latin and Persian letters made of ground spice"></p>

<p align="center">A web design skill for coding agents that are tired of making the same page.<br><a href="README.fa.md">فارسی</a></p>

<p align="center"><img src="media/seasoning.webp" width="100%" alt="A bland landing page with a purple gradient gets a pinch of spice and turns into a yellow shop with a steel tin of seven spices. Choosing a bowl changes the colour of the whole page."></p>

*Chashni* (چاشنی, chaash-NEE) is the Persian word for seasoning. The pinch at the end that makes people ask what you did to it.

Both pages above sell the same thing. You've seen the first one a thousand times: purple gradient, three icons, "Elevate Your Culinary Journey". It's what comes out when nobody makes a decision. The second one starts from a real object, the round steel spice tin that sits in kitchens all over India, and lets that object be the navigation. Pick a bowl and the page takes its colour. There isn't a photo in it, the spices are drawn grain by grain on a canvas.

This pack is how I get from the first to the second. I build sites for a living, about twenty of them went into it, and most of the rules are here because something got sent back, or because it got approved and I wanted to remember why.

## Install

```
npx skills add AmirHosein-Lotfi/chashni
```

Or copy `skills/chashni` into whatever folder your agent reads skills from. It's Markdown, one plain HTML/CSS/JS kit and one Node script. Nothing to build.

Then talk to it normally:

```
/chashni new a site for a two-chair barbershop, here's the logo and six photos
/chashni section the footer is boring
/chashni mobile
/chashni audit ./src
```

A full build stops twice and waits for you, once after the brief and once after the brand. Arguing about an idea is cheaper than arguing about a finished page.

## What it argues about

Load three design guides into an agent and they'll contradict each other by the second section. One says bold concept, the next says don't touch the conventions. The agent then averages them, and the average is beige.

So the pack has a table of who wins. Some of it:

| Subject | One side | The other side | What happens here |
|---|---|---|---|
| Structure | A strong concept is memorable | A shop has to be a shop | The type of business decides. The concept lives inside the structure |
| Warm cream paper | Feels crafted | It's the default look now | Only if the material really is paper, clay or linen |
| Glass | Depth | Decoration | On floating parts, with something behind them worth refracting |
| Sliders | Nobody sees slide two | Clients love them | Fine for a shelf of products. Never for the headline |
| Reduced motion | Kill everything | Design it | A still version that somebody composed |

The rest is in [anti-slop.md](skills/chashni/references/anti-slop.md).

The first line there cost me the most. I once had these rules followed to the letter on a shop. Every nice device was in it, and you couldn't tell it sold anything. The word that came back was "awful", and it was fair. Since then the kind of business picks the skeleton, the brand picks the material, and effects get whatever room is left.

## Right to left

<p align="center"><img src="media/kit.webp" width="100%" alt="The same component kit twice: English left to right, and Persian right to left with everything mirrored"></p>

Most design advice quietly assumes Latin letters. "Tighten the tracking on headlines" is good advice until the script is Persian or Arabic, where the letters are joined and tracking rips them apart. A line reveal with `overflow: hidden` cuts the dots off, and one dot fewer is a different letter.

[rtl.md](skills/chashni/references/rtl.md) covers that, plus the things that don't flip when you set `dir="rtl"`: transforms, gradients, transform origins, and `scrollLeft`, which goes negative. The kit ships in both directions from one stylesheet.

## It checks its own work

`lint.mjs` looks for 23 faults I got bored of finding by hand. This is what it says about the bland page at the top:

```
$ node skills/chashni/scripts/lint.mjs examples/spice-shop/before

ERROR zoom-blocked ×1
      Remove user-scalable=no / maximum-scale from the viewport tag.
      index.html:5  <meta name="viewport" content="width=device-width, initial-scale=1, ma

ERROR focus-hidden ×1
      outline: none and no :focus-visible style anywhere. Add a visible ring.
      index.html:20  .b { outline: none }

warn  gradient-text ×2
      Gradient text is an AI tell. Keep only if it is the brand's material.
      index.html:13  nav b { background-clip: text }
      index.html:18  h1 span { background-clip: text }

...
1 files, 2 errors, 8 warnings
```

It only reads. It's made of regexes, so it will be wrong sometimes, and it can't see ugly. For ugly there's [review.md](skills/chashni/references/review.md), which makes the agent open the page at three sizes, find the three most generic things on it and change them before you ever see it.

## Phones

<p align="center"><img src="media/phones.webp" width="100%" alt="Four phone screens of the spice shop: the tin in pink, a jar card, the tin in yellow, and the footer with the shop's name spilled in sumac"></p>

A phone page gets composed again. Here the tin moves above the headline, the links become a dock you can reach with a thumb, and every screen still ends where the screen ends.

## What's inside

```
skills/chashni/
  SKILL.md              modes, pipeline, hard rules
  references/
    taste.md            what got approved, what got sent back
    site-types.md       skeletons: shop, cafe, clinic, one product, dashboard...
    anti-slop.md        tells to remove, and who wins an argument
    components.md       header, menu, intro, slider, cards, dock, footer
    craft.md            the numbers: spacing, type, forms, states
    glass.md  motion.md  color.md  graphics.md
    mobile.md  rtl.md  words.md
    operate.md  performance.md  review.md
  templates/kit/        working parts, left to right and right to left
  scripts/lint.mjs
examples/spice-shop/    the shop above, and the "before"
```

An agent reads `SKILL.md`, the taste file and two or three others for a given job. It doesn't load the lot.

To poke at the shop yourself, serve the folder and open `/examples/spice-shop/`. Drag your pointer through the name in the footer, it's made of sumac.

```
npx serve .
```

## Make it yours

[taste.md](skills/chashni/references/taste.md) is my taste, not a law. I don't like slanted display type, big decorative numbers, or things that tilt when the mouse moves. You might. Edit that file first, and every time a client says "I hate this" or "yes, that", write it down. The rejected list in mine is longer than the wanted one.

If you disagree with one of the decisions, open an issue and argue. Before and after screenshots win arguments.

## Thanks

I learned a lot from other people's design skills, especially impeccable, ui-ux-pro-max, design-taste-frontend, apple-design and web-design-guidelines. If you use any of them next to this one, the table above decides the ties. Real refraction in React comes from [glisse](https://www.npmjs.com/package/glisse).

The shop is fictional and so are its prices. It's set in [Lalezar](https://github.com/BornaIz/Lalezar) and [Vazirmatn](https://github.com/rastikerdar/vazirmatn), both under the SIL Open Font License. Everything else is [MIT](LICENSE).
