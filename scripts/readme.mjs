// Écrit les README des projets Salks. et leurs dessins, en sombre et en clair.
//
//   node scripts/readme.mjs profil                    ce dépôt (assets/ + README.md)
//   node scripts/readme.mjs hermes ../hermes          un projet : docs/readme/ + README.md
//
// Les textes sont dans scripts/readmes/<projet>.md. Chaque <div data-svg="…"></div> y devient
// une image <picture> (version claire et sombre) ; le reste est du Markdown GitHub ordinaire.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { ART, PROJECTS } from './art.mjs';
import { HUES, ROOT, tokens, write } from './theme.mjs';

const GH = 'https://github.com/SalksCore';
const LINKS = {
  profil: { 'Mes projets': '#projets', 'salks.me': 'https://salks.me', 'Me contacter': '#contact', 'Signer le livre d’or': `${GH}/SalksCore/issues/new?title=livre-d-or&body=Ton+message+ici+(140+caract%C3%A8res+max)`, 'Écrire un e-mail': 'mailto:salks.pro@gmail.com', 'Discord · salks': '' },
  hermes: { Installer: '#installation', Documentation: 'https://hermes.salks.me/fr/docs', 'Signaler un bug': `${GH}/hermes-bot/issues` },
  mnemosyne: { Installer: '#installation', 'Le site': 'https://mnemo.salks.me', 'Signaler un bug': `${GH}/Mn-mosyne/issues` },
  calliope: { 'Ouvrir Calliope': 'https://calliope.salks.me/fiches', 'Lancer en local': '#lancer-en-local', 'Proposer une idée': `${GH}/calliope/issues` },
  myschool: { Installer: '#installation', 'Le site': 'https://myschool.salks.me', 'Signaler un bug': `${GH}/MySchool/issues` },
};
// Vraies captures (PNG sombre et clair déjà dans le dépôt du projet).
const SHOTS = {
  mnemosyne: [['docs/readme/panneau-accueil', 'Le panneau : accueil'], ['docs/readme/panneau-pronote', 'Le panneau : connexion PRONOTE']],
  calliope: [['docs/readme/studio', 'Le studio et l’aperçu du PDF'], ['docs/readme/tableau', 'Le tableau d’explicitation']],
};

const [key, target = '.'] = process.argv.slice(2);
if (!LINKS[key]) { console.error(`Projet inconnu : ${key}`); process.exit(1); }
const profile = key === 'profil';
const repo = resolve(profile ? ROOT : target);
const dir = profile ? 'assets' : 'docs/readme';
const hue = profile ? HUES.salks : PROJECTS[key].hue;
const slug = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Écrit les deux versions d'un dessin et renvoie la balise <picture>. */
function picture(name, draw, attrs, alt) {
  for (const mode of ['dark', 'light']) write(join(repo, dir, `${name}-${mode}.svg`), draw(tokens(hue, mode)));
  const a = alt ?? (draw(tokens(hue, 'dark')).match(/aria-label="([^"]*)"/)?.[1] || name);
  return `<picture><source media="(prefers-color-scheme: light)" srcset="${dir}/${name}-light.svg"><img src="${dir}/${name}-dark.svg" ${attrs} alt="${a}"></picture>`;
}
const full = (name, draw) => `<p>${picture(name, draw, 'width="100%"')}</p>`;
const link = (href, inner) => (href ? `<a href="${href}">${inner}</a>` : inner);

function render(spec) {
  const [n, ...a] = spec.split(':');
  switch (n) {
    case 'banner': return full('banner', (c) => ART.banner(c, a[0]));
    case 'features': return full('features', (c) => ART.features(c, a[0]));
    case 'notice': return full('notice', (c) => ART.notice(c, a.slice(1).join(':')));
    case 'steps': { const p = a.slice(1), pairs = []; for (let i = 0; i < p.length; i += 2) pairs.push([p[i], p[i + 1]]); return full('steps', (c) => ART.steps(c, pairs)); }
    case 'badges': return `<p align="center">\n${a.slice(1).map((t, i) => picture(`badge-${slug(t)}`, (c) => ART.badge(c, t, i === 0), 'height="28"')).join('\n')}\n</p>`;
    case 'foot': return `<p>${link('https://salks.me', picture('footer', (c) => ART.foot(c), 'width="100%"'))}</p>`;
    case 'shots': {
      const cells = SHOTS[a[0]].map(([f, alt]) => `<td width="50%"><picture><source media="(prefers-color-scheme: light)" srcset="${f}-light.png"><img src="${f}-dark.png" alt="${alt}"></picture></td>`).join('');
      return `<table><tr>${cells}</tr></table>`;
    }
    case 'tiles': return ['tiles', 'activity', 'languages'].map((g) => `<p><picture><source media="(prefers-color-scheme: light)" srcset="assets/generated/${g}-light.svg"><img src="assets/generated/${g}-dark.svg" width="100%" alt="${{ tiles: 'Chiffres clés des 12 derniers mois', activity: 'Contributions des 12 derniers mois', languages: 'Langages les plus utilisés' }[g]}"></picture></p>`).join('\n');
    case 'btn': throw new Error('btn hors d’une rangée');
    default: return full(n, (c) => ART[n](c));
  }
}

let md = readFileSync(join(ROOT, 'scripts', 'readmes', `${key}.md`), 'utf8');
// Rangées de boutons : <div class="svgrow"><span data-svg="btn:h:Libellé:p|s"></span>…</div>
md = md.replace(/<div class="svgrow">([\s\S]*?)<\/div>/g, (_, inner) => {
  const btns = [...inner.matchAll(/data-svg="btn:\d+:([^:"]+):([ps])"/g)].map(([, label, kind]) =>
    link(LINKS[key][label], picture(`btn-${slug(label)}`, (c) => ART.btn(c, label, kind), 'height="46"')));
  return `<p align="center">\n${btns.join('&nbsp;\n')}\n</p>`;
});
md = md.replace(/<div(?: class="[^"]*")? data-svg="([^"]+)"><\/div>/g, (_, spec) => render(spec));

const header = `<!-- Écrit par scripts/readme.mjs (dépôt SalksCore/SalksCore) : modifier scripts/readmes/${key}.md puis relancer. -->\n\n`;
const out = join(repo, 'README.md');
// Le livre d'or du profil est rempli par une GitHub Action : on garde ses signatures.
if (profile && existsSync(out)) {
  const old = readFileSync(out, 'utf8').match(/<!-- GUESTBOOK:START -->[\s\S]*?<!-- GUESTBOOK:END -->/);
  if (old) md = md.replace(/<!-- GUESTBOOK:START -->[\s\S]*?<!-- GUESTBOOK:END -->/, old[0]);
}
writeFileSync(out, header + md.trim() + '\n');
console.log(`${key} → ${out}`);
