// DA Salks. : les mêmes jetons que les sites (salks-kit/kit.css). Une teinte par projet
// (--sk-hue), Sora pour les titres, Inter pour le texte, JetBrains Mono pour le code.
// Les couleurs sont calculées en oklch puis converties en hexadécimal : un SVG servi par
// GitHub doit s'afficher partout, y compris dans les lecteurs qui ignorent oklch.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

/** oklch → #rrggbb (clampé dans sRGB). */
export function oklch(L, C, h) {
  const a = C * Math.cos((h * Math.PI) / 180), b = C * Math.sin((h * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const lin = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
  return '#' + lin.map((v) => {
    const c = v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055;
    return Math.round(Math.min(1, Math.max(0, c)) * 255).toString(16).padStart(2, '0');
  }).join('');
}

/** Teintes des projets, comme sur les sites. */
export const HUES = { salks: 84, calliope: 128, kern: 50, hermes: 238, mnemosyne: 350, myschool: 192, don: 22 };

/** Jetons d'une teinte, en sombre ou en clair (kit.css). */
export function tokens(hue, mode) {
  const k = (L, C) => oklch(L, C, hue);
  const t = mode === 'dark'
    ? { bg: k(0.15, 0.008), bg2: k(0.18, 0.01), s1: k(0.21, 0.012), s2: k(0.25, 0.014), l1: k(0.30, 0.014), l2: k(0.38, 0.016),
        ink: k(0.94, 0.012), i2: k(0.78, 0.012), i3: k(0.68, 0.012), acc: k(0.78, 0.15), acct: k(0.80, 0.14), acci: k(0.17, 0.02), soft: k(0.78, 0.15), softA: 0.07 }
    : { bg: k(0.975, 0.008), bg2: k(0.955, 0.012), s1: k(0.995, 0.004), s2: k(0.93, 0.014), l1: k(0.89, 0.014), l2: k(0.80, 0.016),
        ink: k(0.21, 0.015), i2: k(0.40, 0.015), i3: k(0.50, 0.015), acc: k(0.74, 0.16), acct: k(0.48, 0.13), acci: k(0.18, 0.02), soft: k(0.78, 0.15), softA: 0.16 };
  return { ...t, mode, hue };
}

// Noms historiques, lus par generate-stats.mjs.
const legacy = (t) => ({
  ...t, bg3: t.s1, rule: t.l1, rule2: t.l2, text: t.ink, muted: t.i2, faint: t.i3, onSolid: t.acci, accent: t.acct,
  live: t.mode === 'dark' ? '#34d399' : '#059669', wip: t.mode === 'dark' ? '#fbbf24' : '#b45309',
  ramp: [t.mode === 'dark' ? t.s1 : t.s2, ...[0.3, 0.5, 0.75, 1].map((f) => oklch(t.mode === 'dark' ? 0.25 + f * 0.53 : 0.93 - f * 0.45, 0.15 * f, t.hue))],
});
export const THEMES = { dark: legacy(tokens(HUES.salks, 'dark')), light: legacy(tokens(HUES.salks, 'light')) };

const FILES = {
  sora600: ['Sora', 600, 'sora-600'], sora700: ['Sora', 700, 'sora-700'],
  inter400: ['Inter', 400, 'inter-400'], inter500: ['Inter', 500, 'inter-500'], inter600: ['Inter', 600, 'inter-600'],
  mono: ['JB', 400, 'jetbrains-mono-400'],
};
// Clés courtes encore utilisées par generate-stats.mjs.
const ALIAS = { 400: 'inter400', 600: 'inter600', 800: 'sora700', serif: 'sora600', italic: 'inter500' };
const cache = {};
const b64 = (f) => (cache[f] ??= readFileSync(join(ROOT, 'scripts', 'fonts', `${f}.woff2`)).toString('base64'));

/** @font-face embarqués : un SVG servi en <img> ne peut pas charger de police externe. */
export function fonts(...keys) {
  return [...new Set(keys.map((k) => ALIAS[k] ?? k))].map((k) => {
    const [family, weight, file] = FILES[k];
    return `@font-face{font-family:'${family}';font-weight:${weight};src:url(data:font/woff2;base64,${b64(file)}) format('woff2')}`;
  }).join('\n');
}

/** Ne met dans le SVG que les polices qu'il utilise vraiment. */
export function fontsFor(body) {
  const keys = [];
  const uses = (fam, w) => new RegExp(`font-family="${fam}[^"]*"[^>]*font-weight="${w}"|font-weight="${w}"[^>]*font-family="${fam}`).test(body);
  if (uses('Sora', 600)) keys.push('sora600');
  if (uses('Sora', 700)) keys.push('sora700');
  if (/class="mono"|font-family="JB/.test(body)) keys.push('mono');
  const inter = body.replace(/font-family="(Sora|JB)[^"]*"[^>]*>/g, '');
  if (/<text(?![^>]*font-weight)[^>]*>/.test(inter) || /font-weight="400"/.test(inter)) keys.push('inter400');
  if (/font-weight="500"/.test(inter)) keys.push('inter500');
  if (/font-weight="600"/.test(inter)) keys.push('inter600');
  return fonts(...keys);
}

export const SANS = "'Inter', 'Segoe UI', system-ui, sans-serif";
export const DISPLAY = "'Sora', 'Inter', sans-serif";
export const MONO = "'JB', Consolas, ui-monospace, monospace";
export const SERIF = DISPLAY; // les chiffres des stats passent en Sora

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function write(rel, content) {
  const p = rel.startsWith('/') || /^[A-Z]:/i.test(rel) ? rel : join(ROOT, rel);
  mkdirSync(dirname(p), { recursive: true });
  writeFileSync(p, content);
}

// Apparition douce, comme les sites.
export const REVEAL = `.r{opacity:0;animation:reveal .7s cubic-bezier(.2,.7,.2,1) forwards}
@keyframes reveal{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){*{animation-duration:.01ms!important;animation-delay:0s!important}}`;

/** Enveloppe SVG commune : polices, classes de texte, apparition. */
export const svg = (w, h, label, css, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">
<style>
${css}
text{font-family:${SANS}}
.mono{font-family:${MONO}}
.serif{font-family:${DISPLAY};font-weight:600}
.it{font-family:${SANS};font-weight:500}
${REVEAL}
</style>
${body}
</svg>
`;
