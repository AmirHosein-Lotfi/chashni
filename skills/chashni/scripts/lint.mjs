// chashni lint: finds the faults that keep coming back in Latin and Persian sites. Read-only.
//   node lint.mjs <project folder>     exit code 1 if there are errors
//   node lint.mjs --self-test
// Accept a finding on purpose with a comment on the same or previous line:  chashni-ok: <rule> <reason>
// Known limit: regex, not a CSS/JSX parser. Enough for triage; look at each place before changing it.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert';

const SKIP = /^(node_modules|dist|out|build|coverage|public|vendor|_archive|archive|\..*)$/i;
const FIX = {
  'zoom-blocked': 'Remove user-scalable=no / maximum-scale from the viewport tag.',
  'html-lang-dir': 'Persian page: <html lang="fa" dir="rtl">.',
  'fa-tracking': 'Letter-spacing breaks joined Persian letters. Set 0, or scope it to a Latin-only class.',
  'no-reduced-motion': 'The project moves things but never checks prefers-reduced-motion. See motion.md.',
  'reduced-kill-switch': 'A blanket .01ms rule is the only reduced form. Design the still version (motion.md).',
  'focus-hidden': 'outline: none and no :focus-visible style anywhere. Add a visible ring.',
  'img-alt': 'Add alt (empty for decoration).',
  'img-size': 'Add width and height, or the page jumps while loading.',
  'vh-100': '100vh is cut by the phone browser bar. Add 100svh (fit) or 100lvh (cover) after it.',
  'transition-all': 'Name the properties.',
  'layout-motion': 'Animates layout. Use transform, or grid-template-rows for accordions.',
  'webkit-backdrop': 'Add -webkit-backdrop-filter, unless the build adds it.',
  'z-huge': 'Use the named layers (craft.md).',
  'physical-side': 'Left/right in an RTL project. Prefer inline-start/end (ms-, me-, ps-, pe-, text-start).',
  'fonts-many': 'More than 3 font families.',
  'gradient-text': 'Gradient text is an AI tell. Keep only if it is the brand\'s material.',
  'italic': 'Slanted type was rejected, and Persian has no italic.',
  'body-overflow': 'overflow-x: hidden on html/body breaks position: sticky. Use clip.',
  'intro-failsafe': 'An intro that locks the page needs a timer that always removes it.',
  'motion-twice': 'framer-motion and motion are both installed. Keep one.',
  'arabic-letters': 'Arabic ي or ك in Persian text. Use ی and ک.',
  'zwnj': 'Missing half-space, e.g. «می شود» → «می‌شود».',
  'emoji-icon': 'Emoji used in the interface. Use the icon set.',
};
const ERRORS = new Set(['zoom-blocked', 'html-lang-dir', 'no-reduced-motion', 'focus-hidden', 'img-alt']);

const blank = (s) => s.replace(/[^\n]/g, ' ');
const FA = /[\u0600-\u06FF]/;

export function lint(files) { // [{ name, text }] -> [{ rule, name, line, note }]
  const found = [];
  const all = files.map((f) => f.text).join('\n');
  const rtl = /dir=["{'`]*rtl|direction:\s*rtl/.test(all) || (all.match(/[\u0600-\u06FF]/g) || []).length > 400;
  const families = new Set();

  for (const { name, text } of files) {
    const lines = text.split('\n');
    const add = (rule, index, note = '') => {
      const line = text.slice(0, index).split('\n').length;
      const near = `${lines[line - 2] || ''}\n${lines[line - 1] || ''}`;
      const ok = near.match(/chashni-ok:\s*([\w-]+)/);
      if (!ok || ok[1] !== rule) found.push({ rule, name, line, note: note.replace(/\s+/g, ' ').trim().slice(0, 70) });
    };
    const each = (re, src, fn) => { for (const m of src.matchAll(re)) fn(m); };
    const ext = path.extname(name);
    const markup = /\.(html|tsx|jsx|vue|svelte|astro)$/.test(ext);

    // ---- CSS: whole file, or only <style> blocks, comments blanked so line numbers stay right
    let css = '';
    if (/\.(css|scss)$/.test(ext)) css = text;
    else if (/\.(html|vue|svelte|astro)$/.test(ext)) css = text.replace(/([\s\S]*?)(<style[^>]*>)([\s\S]*?)(<\/style>)|[\s\S]+$/g, (all, before, open, body) => (open ? blank(before + open) + body + blank('</style>') : blank(all)));
    css = css.replace(/\/\*[\s\S]*?\*\//g, blank);

    each(/([^{};]*)\{([^{}]*)\}/g, css, (m) => {
      const [, sel, body] = m, at = m.index + sel.length + 1, s = sel.trim();
      const decl = (re, rule, note) => each(re, body, (d) => add(rule, at + d.index, note ? note(d) : `${s} { ${d[0].trim()} }`));
      if (/^@font-face/.test(s)) {
        const fam = body.match(/font-family:\s*["']?([^"';]+)/)?.[1];
        if (fam && !/^\s*src:\s*local\([^)]*\)\s*;?\s*$/m.test(body)) families.add(fam.replace(/\s*(variable|vf|fallback)\s*/gi, '').trim().toLowerCase());
        return;
      }
      if (rtl) {
        const latin = /(^|[-_.\s])(en|lat|latin|mono|ltr|logo|brand|word|wordmark|num|code|eyebrow)\b|lang=|dir=["']?ltr|latin/i.test(s) || /--(en|lat|mono)|mono|direction:\s*ltr|letter-spacing:[^;]*var\(/i.test(body);
        if (!latin) decl(/letter-spacing:\s*-?(?!0(?:[;\s}]|$|em|px|rem))[\d.]+[a-z]*/g, 'fa-tracking');
        if (!/dir=["']?ltr/.test(s)) decl(/(?:^|[;\s])((?:margin|padding|border)-(?:left|right)|text-align:\s*(?:left|right)|float:\s*(?:left|right))/g, 'physical-side');
      }
      if (/100vh/.test(body) && !/\d(?:s|d|l)vh/.test(body)) decl(/[\w-]+:[^;]*100vh/g, 'vh-100');
      decl(/transition(?:-property)?:\s*all\b[^;]*/g, 'transition-all');
      decl(/transition(?:-property)?:[^;]*(?<![\w-])(?:width|height|top|left|right|bottom|margin[\w-]*|padding[\w-]*)(?![\w-])[^;]*/g, 'layout-motion');
      if (/(^|[;\s])backdrop-filter:\s*(?!none)/.test(body) && !/-webkit-backdrop-filter/.test(body)) decl(/backdrop-filter:[^;]*/g, 'webkit-backdrop');
      decl(/z-index:\s*\d{4,}/g, 'z-huge');
      decl(/(?<!-)background-clip:\s*text/g, 'gradient-text');
      decl(/font-style:\s*(?:italic|oblique)/g, 'italic');
      if (/(^|,)\s*(html|body|:root)\s*(,|$)/.test(s)) decl(/overflow(?:-x)?:\s*hidden/g, 'body-overflow');
      if (/outline:\s*(none|0)\b/.test(body) && !/:focus-visible|focus-visible:/.test(all)) decl(/outline:\s*(?:none|0)\b/g, 'focus-hidden');
    });

    // ---- markup
    if (markup) {
      const code = text.replace(/\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->|(?<![:"'`\w])\/\/[^\n]*/g, blank); // an <img> named in a comment is not an image
      each(/<meta[^>]+viewport[^>]*>/gi, text, (m) => /user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*1(\.0)?\b/i.test(m[0]) && add('zoom-blocked', m.index, m[0]));
      each(/<html\b[^>]*>/gi, text, (m) => {
        if (rtl && !/[{]/.test(m[0]) && FA.test(text) && !(/lang=["']fa/.test(m[0]) && /dir=["']rtl/.test(m[0]))) add('html-lang-dir', m.index, m[0]);
      });
      each(/<img\b(?:[^>"'{]|"[^"]*"|'[^']*'|\{(?:[^{}]|\{[^{}]*\})*\})*>/g, code, (m) => {
        if (/\{\s*\.\.\./.test(m[0])) return; // spread props: can't know
        if (!/\balt\b/.test(m[0])) add('img-alt', m.index, m[0]);
        if (!(/\bwidth\b/.test(m[0]) && /\bheight\b/.test(m[0])) && !/aria-hidden/.test(m[0])) add('img-size', m.index, m[0]);
      });
      each(/(?<![\w-])(?:min-)?h-screen(?![\w-])/g, text, (m) => add('vh-100', m.index, m[0]));
      each(/(?<![\w-])transition-all(?![\w-])/g, text, (m) => add('transition-all', m.index, m[0]));
      if (rtl) each(/(?<=["'`\s])-?(?:ml|mr|pl|pr)-(?:\d|\[|auto|px)[\w.\]%-]*|(?<=["'`\s])text-(?:left|right)(?=["'`\s])/g, text, (m) => add('physical-side', m.index, m[0]));
      each(/>[^<{]*?(\p{Extended_Pictographic}(?!\uFE0E))[^<{]*?</gu, text, (m) => !/[©®™]/.test(m[1]) && add('emoji-icon', m.index + 1, m[0]));
    }

    // ---- words
    each(/[\u0600-\u06FF]*[يك][\u0600-\u06FF]*/g, text, (m) => {
      const near = text.slice(Math.max(0, m.index - 60), m.index + 60);
      if (m[0].length > 1 && !/^ال/.test(m[0]) && /[پچژگی]/.test(near) && !/replace|\[[^\]]*[يك]/.test(near)) add('arabic-letters', m.index, m[0]); // not in real Arabic copy or a normaliser
    });
    each(/(?<![\u0600-\u06FF\u200c])(?:ن?می) [\u0622-\u06CC]{2,}/g, text, (m) => add('zwnj', m.index, m[0]));

    // ---- an intro that locks the page
    if (/\.(html|[jt]sx?|mjs|vue|astro)$/.test(ext) && /intro|loader|preload/i.test(name + text.slice(0, 4000)) && /sessionStorage/.test(text) && /overflow|classList\.add|setAttribute|dataset/.test(text) && !/setTimeout/.test(text)) add('intro-failsafe', 0, name);
    if (path.basename(name) === 'package.json' && /"framer-motion"\s*:/.test(text) && /"motion"\s*:/.test(text)) add('motion-twice', text.indexOf('"framer-motion"'));
    each(/fonts\.googleapis\.com\/css2?\?([^"')\s]+)/g, text, (m) => each(/family=([^:&]+)/g, m[1], (f) => families.add(decodeURIComponent(f[1]).replace(/\+/g, ' ').toLowerCase())));
  }

  // ---- whole project
  const moves = /@keyframes|requestAnimationFrame|from ['"](?:framer-motion|motion\/react|gsap)|animate-\w/.test(all);
  const cares = /prefers-reduced-motion|useReducedMotion|reducedMotion|motion-reduce:|motion-safe:/.test(all);
  if (moves && !cares) found.push({ rule: 'no-reduced-motion', name: '(project)', line: 0, note: '' });
  if (moves && /(?:0?\.0*1ms|1ms)\s*!important/.test(all) && (all.match(/prefers-reduced-motion|useReducedMotion|reducedMotion/g) || []).length < 2) found.push({ rule: 'reduced-kill-switch', name: '(project)', line: 0, note: '' });
  if (families.size > 3) found.push({ rule: 'fonts-many', name: '(project)', line: 0, note: [...families].join(', ') });
  return found;
}

function collect(root) {
  const out = [];
  (function walk(dir) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) { if (!SKIP.test(e.name)) walk(p); continue; }
      if (!/\.(css|scss|html|[jt]sx?|mjs|vue|svelte|astro)$|^package\.json$/.test(e.name) || /\.min\.|\.d\.ts$|\.(test|spec)\./.test(e.name) || fs.statSync(p).size > 600_000) continue;
      const text = fs.readFileSync(p, 'utf8').replace(/\r\n/g, '\n');
      if (text.length / (text.split('\n').length || 1) > 1500) continue; // built or minified
      out.push({ name: path.relative(root, p).replaceAll('\\', '/'), text });
    }
  })(root);
  return out;
}

function selfTest() {
  const bad = [
    { name: 'index.html', text: `<html>\n<meta name="viewport" content="width=device-width, maximum-scale=1">\n<style>body{letter-spacing:.02em;overflow-x:hidden}\n.a{height:100vh;transition:all .2s;outline:none;z-index:9999;margin-left:4px}\n.b{backdrop-filter:blur(4px);transition:height .3s;font-style:italic;background-clip:text}\n@keyframes spin{to{rotate:1turn}}</style>\n<body dir="rtl"><p>این صفحه باز می شود</p><p>كتاب پیش از این</p><img src="a.jpg"><button>🚀 برو</button>` },
    { name: 'package.json', text: '{"dependencies":{"framer-motion":"1","motion":"1"}}' },
  ];
  const got = new Set(lint(bad).map((f) => f.rule));
  for (const r of ['zoom-blocked', 'html-lang-dir', 'fa-tracking', 'body-overflow', 'vh-100', 'transition-all', 'focus-hidden', 'z-huge', 'physical-side', 'webkit-backdrop', 'layout-motion', 'italic', 'gradient-text', 'no-reduced-motion', 'zwnj', 'arabic-letters', 'img-alt', 'img-size', 'emoji-icon', 'motion-twice']) assert(got.has(r), `missed: ${r}`);
  const good = [{ name: 'index.html', text: `<html lang="fa" dir="rtl">\n<style>\n.logo-en{letter-spacing:.1em}\nh1{letter-spacing:0}\n/* transition: all */\n.a{height:100vh;height:100svh;transition:transform .2s;margin-inline-start:4px;border-top:1px solid;scroll-margin-top:9px}\n.b{-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}\n:focus-visible{outline:2px solid}\n.c{outline:none}\n/* chashni-ok: italic the client's logo */\n.d{font-style:italic}\n@media (prefers-reduced-motion:reduce){.a{transition:none}}\n@keyframes x{to{opacity:1}}\ninput[dir=ltr]{text-align:left}\n</style>\n<!-- <img> --><p>این صفحه باز می‌شود، کتاب، العربية</p><img src="a.jpg" alt="" width="4" height="4">` }];
  assert.deepEqual(lint(good), []);
  console.log('self-test ok');
}

if (process.argv[2] === '--self-test') selfTest();
else {
  const root = process.argv[2];
  if (!root || !fs.existsSync(root) || !fs.statSync(root).isDirectory()) { console.error('Usage: node lint.mjs <project folder> | --self-test'); process.exit(2); }
  const files = collect(root), found = lint(files), groups = Object.groupBy(found, (f) => f.rule);
  const order = Object.keys(FIX).filter((r) => groups[r]).sort((a, b) => ERRORS.has(b) - ERRORS.has(a));
  for (const r of order) {
    console.log(`\n${ERRORS.has(r) ? 'ERROR' : 'warn '} ${r} ×${groups[r].length}\n      ${FIX[r]}`);
    for (const f of groups[r].slice(0, 6)) console.log(`      ${f.name}${f.line ? ':' + f.line : ''}  ${f.note}`);
    if (groups[r].length > 6) console.log(`      … and ${groups[r].length - 6} more`);
  }
  const errors = found.filter((f) => ERRORS.has(f.rule)).length;
  console.log(`\n${files.length} files, ${errors} errors, ${found.length - errors} warnings`);
  process.exitCode = errors ? 1 : 0;
}
