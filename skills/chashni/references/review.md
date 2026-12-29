# Review

Two rounds at most: look, fix everything, look again. Look at the **running page**, not at the code.

## 1. Machine
```
node <this skill>/scripts/lint.mjs <project>
```
Fix errors. Judge warnings one by one. Accept one with a comment `chashni-ok: <rule> <reason>`.

## 2. Eyes
Screenshots at 390×844, 1366×768 and 1440×900, at the top of every section and after the motion has settled.
- [ ] First screen: complete, nothing important cut, idea clear in 3 seconds
- [ ] Can a stranger say what kind of site this is?
- [ ] Each section fits its frame, equal edges, no empty half, no orphan strip
- [ ] Neighbouring sections differ in layout and surface
- [ ] One low note (a dark or saturated section) and enough contrast overall
- [ ] No half cards, no cropped products, no repeated photo
- [ ] Glass has something behind it and its text stays readable all the way down
- [ ] Floating parts cover nothing
- [ ] Numbers, counters and lazy content are really there after a fast scroll
- [ ] Footer is a finale
- [ ] Squint, memory and swap tests pass

## 3. Hands
- [ ] Keyboard only: skip link, menu, slider, dialog, Escape, focus returns
- [ ] Phone: every button on the first tap, also near the edges; sheet scrolls, page behind doesn't
- [ ] Tap tabs and accordions fast: nothing jumps
- [ ] Anchors land right, back button works, reload mid-page works
- [ ] Intro: first visit only, can be skipped, page appears if scripts fail
- [ ] Reduced motion: complete still page
- [ ] Long name, empty list, failed request, sold out
- [ ] 200% zoom and 320px width without sideways scroll

## 4. Words
- [ ] RTL pages: half-spaces, local digits, «ی ک» in Persian, no letter-spacing
- [ ] Every claim came from the client. Test content is marked as a sample and listed
- [ ] Buttons say what happens

## Score (only for `audit`)
Ten points each. Under 7 needs work.
| Area | Question |
|---|---|
| Fit | Right structure for this business |
| Idea | One idea, only theirs |
| Hierarchy | First, second, third are clear |
| Type | Scale, Persian details, measure |
| Colour and light | Range, contrast, material |
| Layout | Frames, edges, rhythm, variety |
| Motion | Purpose, feel, still version |
| Phone | Composed, reachable, light |
| States and access | Complete, keyboard, contrast |
| Speed | Measured |

Report: three things that work, then problems by weight (**blocks release / hurts / polish**), each with place, reason and fix. Say what was not checked.

## Self-critique before showing
Write the three most generic things about the page. Change them. If someone who dislikes AI design saw it, what would they point at first?
