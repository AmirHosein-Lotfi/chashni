// chashni kit behaviour. No dependencies. Every part finds its own markup and does nothing without it.
const still = matchMedia('(prefers-reduced-motion: reduce)');
const root = document.documentElement;
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

// ---- intro: ends by itself, runs at 3x on any input, and is removed by a timer whatever happens
if (root.classList.contains('intro-on')) {
  const anims = () => document.getAnimations().filter((a) => /^(curtain|mark)-/.test(a.animationName));
  const hurry = () => anims().forEach((a) => { a.playbackRate = 3; });
  const inputs = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
  const end = () => { root.classList.remove('intro-on'); inputs.forEach((t) => removeEventListener(t, hurry)); };
  inputs.forEach((t) => addEventListener(t, hurry, { passive: true }));
  document.querySelector('.intro')?.addEventListener('animationend', (e) => e.animationName === 'curtain-lift' && end());
  setTimeout(end, 5000); // failsafe
}

// ---- header: leaves upward when the footer is a third in view, comes back the same way
const header = document.querySelector('.header');
const footer = document.querySelector('.footer');
const menuBtn = document.querySelector('[data-menu]');
const menu = menuBtn && document.getElementById(menuBtn.getAttribute('aria-controls'));
let setMenu = () => {};

if (menu) {
  let timer, hovering = false;
  setMenu = (open, focus) => {
    clearTimeout(timer);
    menu.toggleAttribute('data-open', open);
    menu.inert = !open;
    menuBtn.setAttribute('aria-expanded', open);
    if (open && focus) menu.querySelector('a, button')?.focus();
  };
  const isOpen = () => menu.hasAttribute('data-open');
  const later = (open, ms) => { clearTimeout(timer); timer = setTimeout(setMenu, ms, open); };
  menu.inert = true;
  for (const el of [menuBtn, menu]) {
    // hover intent, mouse only: passing by doesn't flash it, and there is time to cross the gap
    el.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { hovering = true; later(true, 70); } });
    el.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') { hovering = false; later(false, 220); } });
  }
  menuBtn.addEventListener('click', (e) => setMenu(hovering || !isOpen(), e.detail === 0)); // detail 0 = keyboard
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && isOpen()) { setMenu(false); menuBtn.focus(); } });
  addEventListener('pointerdown', (e) => { if (isOpen() && !header.contains(e.target)) setMenu(false); });
  header.addEventListener('focusout', (e) => { if (e.relatedTarget && !header.contains(e.relatedTarget)) setMenu(false); });
  menu.addEventListener('click', (e) => e.target.closest('a') && setMenu(false));
}
if (header && footer) {
  new IntersectionObserver(([e]) => {
    header.toggleAttribute('data-away', e.isIntersecting);
    header.inert = e.isIntersecting;
    if (e.isIntersecting) setMenu(false);
  }, { rootMargin: '0px 0px -33% 0px' }).observe(footer);
}

// ---- light on glass answers the pointer
addEventListener('pointermove', (e) => {
  const g = e.pointerType === 'mouse' && e.target.closest?.('.glass');
  if (!g) return;
  const b = g.getBoundingClientRect();
  g.style.setProperty('--a', `${Math.atan2(e.clientY - b.top - b.height / 2, e.clientX - b.left - b.width / 2) * 57.3 + 90}deg`);
}, { passive: true });

// ---- slider: native scroll-snap, plus mouse drag with release velocity, arrows that loop, bars that follow the finger
for (const box of $$('[data-slider]')) {
  const track = box.querySelector('.track'), dots = box.querySelector('.dots'), slides = [...track.children];
  const rtl = getComputedStyle(track).direction === 'rtl' ? -1 : 1; // scrollLeft runs negative in RTL
  const step = () => (slides[1] ? Math.abs(slides[1].offsetLeft - slides[0].offsetLeft) : track.clientWidth);
  const stops = () => Math.max(1, Math.round((track.scrollWidth - track.clientWidth) / step()) + 1);
  const at = () => Math.abs(track.scrollLeft) / step();
  const go = (i) => { const n = stops(); track.scrollTo({ left: rtl * (((i % n) + n) % n) * step(), behavior: still.matches ? 'auto' : 'smooth' }); };
  const paint = () => {
    const p = at();
    [...dots.children].forEach((b, i) => {
      const t = Math.max(0, 1 - Math.abs(p - i));
      b.firstChild.style.cssText = `width:${6 + 18 * t}px;opacity:${0.35 + 0.65 * t}`;
      t > 0.5 ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current');
    });
  };
  const build = () => {
    const n = stops();
    if (dots.children.length !== n) {
      dots.replaceChildren(...Array.from({ length: n }, (_, i) => {
        const b = document.createElement('button');
        b.type = 'button'; b.setAttribute('aria-label', `${(i + 1).toLocaleString(root.lang)} / ${n.toLocaleString(root.lang)}`);
        b.append(document.createElement('i')); b.onclick = () => go(i);
        return b;
      }));
    }
    box.querySelector('.slider-ui').hidden = n < 2;
    paint();
  };
  new ResizeObserver(build).observe(track);
  let raf = 0;
  track.addEventListener('scroll', () => { raf ||= requestAnimationFrame(() => { raf = 0; paint(); }); }, { passive: true });
  box.querySelector('[data-prev]')?.addEventListener('click', () => go(Math.round(at()) - 1));
  box.querySelector('[data-next]')?.addEventListener('click', () => go(Math.round(at()) + 1));

  let drag = null;
  track.addEventListener('dragstart', (e) => e.preventDefault());
  track.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse' && e.button === 0) drag = { x: e.clientX, from: track.scrollLeft, v: 0, lx: e.clientX, lt: e.timeStamp, on: false }; });
  addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (!drag.on) { if (Math.abs(dx) < 10) return; drag.on = true; track.classList.add('dragging'); } // a click stays a click
    const dt = e.timeStamp - drag.lt;
    if (dt > 0) drag.v = 0.7 * drag.v + 0.3 * ((e.clientX - drag.lx) / dt);
    drag.lx = e.clientX; drag.lt = e.timeStamp;
    track.scrollLeft = drag.from - dx;
  });
  const drop = (e) => {
    if (!drag) return;
    const d = drag; drag = null;
    if (!d.on) return;
    const v = e.timeStamp - d.lt > 80 ? 0 : d.v; // held still before letting go: no throw
    const aim = Math.abs(track.scrollLeft - v * 180) / step();
    const i = Math.min(stops() - 1, Math.max(0, Math.round(aim)));
    go(i);
    const snap = () => track.classList.remove('dragging');
    'onscrollend' in window ? track.addEventListener('scrollend', snap, { once: true }) : 0;
    setTimeout(snap, 700); // also when the track was already in place and no scrollend comes
  };
  addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
}

// ---- dock: the lit drop follows the section on screen
const dock = document.querySelector('.dock');
if (dock) {
  const links = $$('a', dock), parts = links.map((a) => document.querySelector(a.hash));
  dock.style.setProperty('--items', links.length);
  let raf = 0;
  const look = () => {
    raf = 0;
    const i = parts.findLastIndex((s) => s && s.getBoundingClientRect().top < innerHeight / 2);
    dock.toggleAttribute('data-off', i < 0);
    if (i >= 0) dock.style.setProperty('--at', i);
    links.forEach((a, n) => (n === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  };
  addEventListener('scroll', () => { raf ||= requestAnimationFrame(look); }, { passive: true });
  look();
}

// ---- loops run only on screen
const live = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('is-live', e.isIntersecting)));
$$('[data-live]').forEach((el) => live.observe(el));

// ---- reveal: nothing is hidden by CSS alone. Only what is below the fold now gets hidden, then arrives once.
if (!still.matches) {
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    // anything already passed by a fast scroll arrives too
    if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
    e.target.classList.add('arrive'); e.target.classList.remove('below'); io.unobserve(e.target);
  }), { rootMargin: '0px 0px -8% 0px' });
  $$('[data-reveal]').forEach((el) => { if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('below'); io.observe(el); } });
}
