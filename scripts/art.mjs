// Les dessins des README Salks. : bannières, cartes, boutons, badges et schémas.
// Chaque fonction reçoit les jetons d'une teinte (theme.mjs › tokens) et rend un SVG complet.
import { HUES, tokens, oklch, fontsFor, esc } from './theme.mjs';

export const PROJECTS = {
  hermes: { hue: HUES.hermes, name: 'Hermès', kicker: 'Maintenant open source', l1: 'Le bot Discord', l2: 'des freelances.',
    sub: 'Commandes, espace client, avis, captcha, bienvenue, automodération.', url: 'hermes.salks.me',
    feats: [['Commandes', 'Formulaire, devis, un salon par projet'], ['Espace client', 'Carte d’avancement et avis publié'], ['Vérification', 'Captcha en message privé'], ['Un fichier', 'hermes.config.json, relu à chaud']] },
  mnemosyne: { hue: HUES.mnemosyne, name: 'Mnémosyne', kicker: 'Bot Discord PRONOTE', l1: 'PRONOTE,', l2: 'dans tes messages Discord.',
    sub: 'Le brief du matin, les alertes en direct, le sac du lendemain, l’heure de départ.', url: 'mnemo.salks.me',
    feats: [['Brief du matin', 'L’emploi du temps du jour en une image'], ['En temps réel', 'Notes, devoirs, salles, cours annulés'], ['Le sac', 'Ton matériel matière par matière'], ['L’heure de départ', 'Bus, tram, train, avec les retards']] },
  calliope: { hue: HUES.calliope, name: 'Calliope', kicker: 'Bac de français', l1: 'Tes fiches du bac,', l2: 'prêtes à imprimer.',
    sub: 'Explication linéaire, dissertation, tableau d’explicitation. PDF ou Word.', url: 'calliope.salks.me',
    feats: [['Trois modes', 'EL, dissertation, tableau Nommer · Citer · Justifier · Expliciter'], ['Design du PDF', 'Modèle, couleur, police, taille, citations surlignées'], ['Aperçu fidèle', 'Le vrai PDF, rendu pendant que tu écris'], ['Rien ne part', 'Tes fiches restent dans ton navigateur']] },
  myschool: { hue: HUES.myschool, name: 'MySchool', kicker: 'Windows · Android', l1: 'Ton classeur,', l2: 'rangé tout seul.',
    sub: 'Scanne tes cours, retrouve-les partout, révise avec Claude.', url: 'myschool.salks.me',
    feats: [['Numérisation', 'Scanner Wi-Fi piloté en HTTP, recto et verso'], ['Rangement auto', 'L’OCR lit l’identifiant de la page'], ['Recherche', 'Dans le texte de tous tes cours'], ['Fiches de révision', 'Rédigées par Claude, sur PC']] },
  kern: { hue: HUES.kern, name: 'Kern', kicker: 'Bientôt', sub: 'Ton poste de commande desktop.' },
  don: { hue: HUES.don, name: 'Don', kicker: 'Soutenir', sub: 'Aider les projets à rester gratuits.', url: 'don.salks.me' },
};
const ORDER = ['hermes', 'mnemosyne', 'calliope', 'myschool', 'kern', 'don'];

// ── primitives ─────────────────────────────────────────────────────────
const D = (attrs = '') => `font-family="Sora" ${attrs}`;
const T = (x, y, fill, size, text, extra = '') => `<text x="${x}" y="${y}" fill="${fill}" font-size="${size}" ${extra}>${esc(text)}</text>`;
const soft = (c, attrs) => `<circle ${attrs} fill="${c.soft}" fill-opacity="${c.softA}"/>`;
const dash = (c, x, y) => `<rect x="${x}" y="${y}" width="9" height="2.5" rx="1" fill="${c.acct}"/>`;
const wrap = (t, n) => { const out = []; let line = ''; for (const w of t.split(' ')) { if ((line + ' ' + w).trim().length > n) { out.push(line.trim()); line = w; } else line += ' ' + w; } out.push(line.trim()); return out; };
// Police par attribut (font-family="Sora"…), héritée de Inter à la racine : une règle CSS
// sur <text> écraserait les attributs, d'où cette enveloppe à part.
const doc = (w, h, label, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}" font-family="Inter, 'Segoe UI', sans-serif">
<style>
${fontsFor(body)}
</style>
${body}
</svg>
`;

const GLYPH = {
  calliope: (c) => `<path fill="${c.acc}" d="M16 2 26 14 16 30 6 14Z"/><path stroke="${c.bg}" stroke-width="2" d="M16 30V17"/><circle cx="16" cy="14.5" r="2.6" fill="${c.bg}"/>`,
  kern: (c) => `<path fill="${c.acc}" d="M3 9h22c0 4.5-3 7-7.5 7H17v5h5v5H8v-5h5v-5h-1C7 16 3 13.5 3 9Z"/><path stroke="${c.acc}" stroke-width="2.2" stroke-linecap="round" d="M27 4l-2 3M30 9h-3M29 14l-2-1"/>`,
  hermes: (c) => `<path fill="${c.acc}" d="M3 24c8 0 13-5 17-13 2-4 5-7 9-8-1 6-3 10-7 12 2.6 0 4.6-.7 6.6-2-1.8 3.8-5.4 6-9.6 6.4 1.8.8 3.8.9 5.8.2C21.6 23 17 24.6 12 24.6 8.6 25 5.4 25 3 24Z"/>`,
  mnemosyne: (c) => `<circle cx="12" cy="16" r="8" fill="none" stroke="${c.acc}" stroke-width="3.4"/><circle cx="20" cy="16" r="8" fill="none" stroke="${c.acc}" stroke-width="3.4" opacity=".55"/>`,
  myschool: (c) => `<rect x="9" y="3" width="18" height="22" rx="3" fill="${c.acc}" opacity=".45"/><rect x="5" y="7" width="18" height="22" rx="3" fill="${c.acc}"/><path stroke="${c.bg}" stroke-width="2.2" stroke-linecap="round" d="M9 13h6M9 18h10M9 22h8"/>`,
  don: (c) => `<ellipse cx="16" cy="22" rx="11" ry="4.5" fill="${c.acc}" opacity=".45"/><ellipse cx="16" cy="17" rx="11" ry="4.5" fill="${c.acc}" opacity=".7"/><ellipse cx="16" cy="12" rx="11" ry="4.5" fill="${c.acc}"/>`,
};
const glyph = (k, c, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s / 32})">${GLYPH[k](c)}</g>`;
const salks = (c, x, y, h) => `<g transform="translate(${x} ${y}) scale(${(h / 124).toFixed(4)}) translate(30 116)"><text x="0" y="0" ${D('font-weight="700"')} font-size="150" letter-spacing="-5" fill="${c.ink}">Salks</text><polygon points="-18,0 38,0 68,-36 12,-36" fill="${c.acc}"/><circle cx="386" cy="-17" r="17" fill="${c.acc}"/></g>`;

function visual(k, c) {
  if (k === 'hermes' || k === 'mnemosyne') {
    const t = k === 'hermes'
      ? ['Hermès', 'COMMANDE #0001', 'Passer commande', 'Un projet ? Remplis le formulaire,', 'je te réponds avec un devis.', 'Passer commande']
      : ['Mnémosyne', 'BRIEF DU MATIN', 'Mardi 12 décembre', '8 h · Français · salle B204', '10 h · Maths · cours annulé', 'Voir la journée'];
    const nw = t[0].length * 9.2;
    return `<g transform="translate(700 70)"><rect width="500" height="270" rx="16" fill="#313338"/><path d="M0 16a16 16 0 0 1 16-16h468a16 16 0 0 1 16 16v22H0Z" fill="#2b2d31"/><circle cx="20" cy="19" r="5" fill="#ed6a5e"/><circle cx="38" cy="19" r="5" fill="#f4bf4f"/><circle cx="56" cy="19" r="5" fill="#61c554"/>
<circle cx="40" cy="80" r="18" fill="${c.acc}"/>${glyph(k, { ...c, acc: c.acci, bg: c.acc }, 28, 68, 24)}
${T(70, 76, '#f2f3f5', 15, t[0], 'font-weight="600"')}<rect x="${74 + nw}" y="64" width="30" height="15" rx="3" fill="#5865f2"/>${T(78 + nw, 75, '#ffffff', 9, 'APP', 'font-weight="700"')}
<rect x="70" y="92" width="400" height="150" rx="8" fill="#2b2d31"/><rect x="70" y="92" width="4" height="150" rx="2" fill="${c.acc}"/>
${T(90, 118, '#b5bac1', 11, t[1], 'font-weight="600" letter-spacing="1"')}${T(90, 145, '#f2f3f5', 19, t[2], D('font-weight="700"'))}
${T(90, 172, '#dbdee1', 13.5, t[3])}${T(90, 192, '#dbdee1', 13.5, t[4])}
<rect x="90" y="208" width="130" height="24" rx="5" fill="#5865f2"/>${T(155, 224, '#ffffff', 12, t[5], 'font-weight="600" text-anchor="middle"')}</g>`;
  }
  if (k === 'calliope') {
    const paper = oklch(0.97, 0.006, c.hue), l1 = oklch(0.85, 0.01, c.hue), l2 = oklch(0.88, 0.01, c.hue);
    return `<g transform="translate(780 40) rotate(4)"><rect width="330" height="320" rx="6" fill="${paper}"/><path d="M0 6a6 6 0 0 1 6-6h318a6 6 0 0 1 6 6v40H0Z" fill="${c.acc}"/>${T(22, 30, c.acci, 16, 'Explication linéaire', D('font-weight="700"'))}
${[0, 1, 2, 3].map((i) => `<rect x="22" y="${70 + i * 58}" width="${i % 2 ? 250 : 286}" height="10" rx="5" fill="${l1}"/><rect x="22" y="${88 + i * 58}" width="${i % 2 ? 180 : 220}" height="10" rx="5" fill="${l2}"/><rect x="22" y="${106 + i * 58}" width="120" height="10" rx="5" fill="${c.acc}" fill-opacity=".35"/>`).join('')}</g>`;
  }
  const sheets = [oklch(0.30, 0.05, c.hue), oklch(0.45, 0.09, c.hue), c.acc];
  return `<g transform="translate(760 50)">${sheets.map((f, i) => `<rect x="${i * 24}" y="${i * 18}" width="300" height="290" rx="12" fill="${f}"/>`).join('')}${T(72, 96, c.acci, 15, 'HIST-TH1-CH1-S1-2627', 'font-family="JB"')}${[0, 1, 2, 3, 4].map((i) => `<rect x="72" y="${122 + i * 26}" width="${230 - i * 16}" height="8" rx="4" fill="${c.acci}" opacity=".35"/>`).join('')}</g>`;
}

// ── dessins ────────────────────────────────────────────────────────────
export const ART = {
  banner(c, k) {
    const d = PROJECTS[k], x = 150 + Math.round(d.name.length * 18.6), fs = Math.min(50, Math.floor(600 / (Math.max(d.l1.length, d.l2.length) * 0.56))), sub = wrap(d.sub, 58);
    return doc(1280, 410, `${d.name} : ${d.l1} ${d.l2} ${d.sub}`, `<rect width="1280" height="410" rx="24" fill="${c.bg}"/>${soft(c, 'cx="1150" cy="60" r="320"')}
${glyph(k, c, 64, 58, 40)}${T(116, 88, c.ink, 28, d.name, D('font-weight="700"'))}<rect x="${x - 16}" y="62" width="1" height="30" fill="${c.l2}"/>${T(x, 84, c.i3, 15, 'by')}${salks(c, x + 24, 66, 19)}
${dash(c, 64, 163)}${T(82, 170, c.acct, 17, d.kicker, 'font-weight="600"')}
${T(64, 228, c.ink, fs, d.l1, D('font-weight="600" letter-spacing="-1"'))}${T(64, 228 + Math.round(fs * 1.2), c.acct, fs, d.l2, D('font-weight="600" letter-spacing="-1"'))}
${sub.map((l, j) => T(64, 330 + j * 26, c.i2, 18, l)).join('')}${visual(k, c)}`);
  },
  hero(c) {
    return doc(1280, 420, 'Salks. Ensemble, construisons quelque chose de grand. Développeur Minecraft et web, en freelance.', `<rect width="1280" height="420" rx="24" fill="${c.bg}"/>${soft(c, 'cx="1180" cy="40" r="300"')}
${salks(c, 72, 70, 70)}${T(72, 210, c.ink, 52, 'Ensemble, construisons', D('font-weight="600" letter-spacing="-1"'))}${T(72, 272, c.acct, 52, 'quelque chose de grand.', D('font-weight="600" letter-spacing="-1"'))}
${T(72, 330, c.i2, 21, 'Développeur Minecraft et web, en freelance. Outils libres sous AGPL.')}
<g transform="translate(880 150)">${ORDER.map((k, i) => { const cc = tokens(PROJECTS[k].hue, c.mode); return `<g transform="translate(${(i % 3) * 110} ${Math.floor(i / 3) * 110})"><rect width="92" height="92" rx="22" fill="${cc.s1}" stroke="${cc.l1}"/>${glyph(k, cc, 26, 26, 40)}</g>`; }).join('')}</g>`);
  },
  btn(c, label, kind) {
    const w = Math.round(label.length * 9.4 + 52), p = kind === 'p';
    return doc(w, 48, label, `<rect x=".5" y=".5" width="${w - 1}" height="47" rx="23.5" fill="${p ? c.acc : 'none'}" stroke="${p ? c.acc : c.l2}"/>${T(w / 2, 30, p ? c.acci : c.ink, 16, label, 'text-anchor="middle" font-weight="600"')}`);
  },
  badge(c, label, first) {
    const w = Math.round(label.length * 7.6 + 28);
    return doc(w, 28, label, `<rect x=".5" y=".5" width="${w - 1}" height="27" rx="13.5" fill="${first ? c.acc : c.s1}" stroke="${first ? c.acc : c.l1}"/>${T(w / 2, 18.5, first ? c.acci : c.ink, 12.5, label, 'text-anchor="middle" font-weight="600"')}`);
  },
  facts(c) {
    const f = [['4', 'projets open source'], ['AGPL-3.0', 'licence commune'], ['Java · TS', 'Minecraft et web'], ['France', 'à distance']];
    return doc(1280, 130, f.map((x) => x.join(' ')).join(', '), `<rect x=".5" y=".5" width="1279" height="129" rx="18" fill="${c.bg2}" stroke="${c.l1}"/>${f.map(([a, b], i) => `<g transform="translate(${48 + i * 305} 0)">${i ? `<rect x="-28" y="34" width="1" height="62" fill="${c.l1}"/>` : ''}${T(0, 62, c.ink, 32, a, D('font-weight="600"'))}${T(0, 94, c.i3, 16, b)}</g>`).join('')}`);
  },
  cards(c) {
    return doc(1280, 710, ORDER.map((k) => `${PROJECTS[k].name} : ${PROJECTS[k].sub}`).join(' '), ORDER.map((k, i) => {
      const d = PROJECTS[k], cc = tokens(d.hue, c.mode), x = (i % 2) * 648, y = Math.floor(i / 2) * 242, url = d.url || 'bientôt';
      return `<g transform="translate(${x} ${y})"><clipPath id="cl${i}"><rect width="632" height="226" rx="20"/></clipPath><g clip-path="url(#cl${i})"><rect width="632" height="226" fill="${cc.bg}"/>${soft(cc, 'cx="632" cy="0" r="150"')}</g><rect x=".5" y=".5" width="631" height="225" rx="20" fill="none" stroke="${cc.l1}"/>
${glyph(k, cc, 32, 32, 44)}${T(90, 64, cc.ink, 26, d.name, D('font-weight="700"'))}${dash(cc, 32, 114)}${T(48, 120, cc.acct, 14, d.kicker, 'font-weight="600"')}
${wrap(d.sub, 62).map((l, j) => T(32, 150 + j * 21, cc.i2, 15.5, l)).join('')}<rect x="32.5" y="176.5" width="${url.length * 8 + 39}" height="29" rx="14.5" fill="none" stroke="${cc.l2}"/>${T(52, 196, cc.ink, 13, `${url} →`, 'font-weight="600"')}</g>`;
    }).join(''));
  },
  journey(c) {
    const j = [['2023', 'PocketMine-MP', 'EarthRebornMC'], ['2024', 'Web', 'EarthQuestMC'], ['2025', 'Java et Minecraft', 'EarthQuestMC'], ['2026', 'Freelance et open source', 'Salks.']];
    return doc(1280, 190, j.map((x) => x.join(' ')).join(', '), `<rect x=".5" y=".5" width="1279" height="189" rx="18" fill="${c.bg2}" stroke="${c.l1}"/><rect x="60" y="70" width="1160" height="2" fill="${c.l2}"/>${j.map(([a, b, d], i) => `<g transform="translate(${60 + i * 330} 0)"><circle cy="71" r="9" fill="${i === 3 ? c.acc : c.bg2}" stroke="${c.acc}" stroke-width="3"/>${T(0, 46, c.acct, 18, a, D('font-weight="600"'))}${T(0, 112, c.ink, 18, b, 'font-weight="600"')}${T(0, 140, c.i3, 15, d)}</g>`).join('')}`);
  },
  stack(c) {
    const s = ['Java', 'TypeScript', 'JavaScript', 'PHP', 'Dart · Flutter', 'Next.js', 'React', 'Node.js', 'Tauri', 'Forge', 'Bukkit · Spigot', 'PocketMine-MP', 'discord.js', 'MySQL', 'PostgreSQL', 'Supabase', 'Cloudflare', 'Docker', 'GitHub Actions'];
    let x = 0, y = 0;
    const pills = s.map((t) => { const w = Math.round(t.length * 9.5 + 40); if (x + w > 1280) { x = 0; y += 58; } const r = `<g transform="translate(${x} ${y})"><rect x=".5" y=".5" width="${w - 1}" height="43" rx="21.5" fill="${c.s1}" stroke="${c.l1}"/>${T(w / 2, 28, c.ink, 16, t, 'text-anchor="middle" font-weight="500"')}</g>`; x += w + 10; return r; }).join('');
    return doc(1280, y + 46, s.join(', '), pills);
  },
  foot(c) {
    const names = ['hermes', 'mnemosyne', 'calliope', 'myschool'].map((k) => PROJECTS[k].name).join('  ·  ');
    return doc(1280, 90, `Conçu, développé et maintenu par Salks. ${names}`, `<rect x=".5" y=".5" width="1279" height="89" rx="16" fill="${c.bg2}" stroke="${c.l1}"/>${T(36, 52, c.i3, 16, 'Conçu, développé et maintenu par')}${salks(c, 300, 30, 28)}${T(1244, 52, c.i3, 15, names, 'text-anchor="end"')}`);
  },
  features(c, k) {
    const d = PROJECTS[k];
    return doc(1280, 292, d.feats.map((f) => f.join(' : ')).join('. '), d.feats.map(([a, b], i) => `<g transform="translate(${(i % 2) * 648} ${Math.floor(i / 2) * 154})"><rect x=".5" y=".5" width="631" height="137" rx="18" fill="${c.bg2}" stroke="${c.l1}"/>${T(30, 48, c.acct, 14, `0${i + 1}`, D('font-weight="600"'))}${T(30, 82, c.ink, 22, a, D('font-weight="600"'))}${T(30, 112, c.i2, 16, b)}</g>`).join(''));
  },
  ident(c) {
    const parts = [['HIST', 'matière'], ['TH1', 'thème'], ['CH1', 'chapitre'], ['S1', 'séance'], ['2627', 'année']];
    return doc(1280, 170, 'HIST-TH1-CH1-S1-2627 : matière, thème, chapitre, séance, année', `<rect x=".5" y=".5" width="1279" height="169" rx="18" fill="${c.bg2}" stroke="${c.l1}"/>${parts.map(([a, b], i) => { const w = a.length * 22 + 36; return `<g transform="translate(${70 + i * 236} 0)"><rect x=".5" y="34.5" width="${w - 1}" height="55" rx="12" fill="${i === 0 ? c.acc : c.s1}" stroke="${i === 0 ? c.acc : c.l1}"/>${T(w / 2, 71, i === 0 ? c.acci : c.ink, 24, a, 'text-anchor="middle" font-family="JB"')}${T(w / 2, 124, c.i3, 15, b, 'text-anchor="middle"')}${i < 4 ? T(w + 60, 70, c.i3, 24, '-') : ''}</g>`; }).join('')}`);
  },
  notice(c, text) {
    const L = wrap(text, 110), h = 52 + L.length * 26;
    return doc(1280, h, text, `<rect x=".5" y=".5" width="1279" height="${h - 1}" rx="16" fill="${c.soft}" fill-opacity="${c.softA}" stroke="${c.acc}" stroke-opacity=".5"/><circle cx="40" cy="44" r="7" fill="${c.acc}"/>${L.map((l, i) => T(64, 50 + i * 26, c.ink, 17, l)).join('')}`);
  },
  flow(c) {
    const st = [['En attente', 'commande-0001', 'Le client remplit le formulaire'], ['Devis', 'devis-0001', 'Vous affinez le projet'], ['Espace client', 'projet-0001', 'La carte d’avancement est épinglée'], ['Avancement', 'même salon', 'Le client est prévenu'], ['Avis', '#avis', 'Note de 1 à 5, publiée']];
    return doc(1280, 220, st.map((s) => s.join(' ')).join(', '), `<rect x=".5" y=".5" width="1279" height="219" rx="18" fill="${c.bg2}" stroke="${c.l1}"/><rect x="56" y="64" width="1048" height="2" fill="${c.l2}"/>${st.map(([a, b, d], i) => `<g transform="translate(${56 + i * 262} 0)"><circle cy="65" r="16" fill="${i === 4 ? c.acc : c.s1}" stroke="${c.acc}" stroke-width="2.5"/>${T(0, 71, i === 4 ? c.acci : c.ink, 14, i + 1, D('font-weight="600" text-anchor="middle"'))}${T(-16, 118, c.ink, 19, a, D('font-weight="600"'))}${T(-16, 146, c.acct, 14, b, 'font-family="JB"')}${T(-16, 174, c.i3, 14.5, d)}</g>`).join('')}`);
  },
  layers(c) {
    const l = [['Valeurs par défaut', 'dans le code', 0], ['defaults', 'pour tous les serveurs', 1], ['guilds.<id>', 'pour un serveur', 1], ['Commandes', '/config, /tickets installer…', 0]];
    return doc(1280, 150, 'Ordre d’application : valeurs par défaut, defaults, guilds.<id>, commandes. Chaque couche remplace la précédente.', `<rect x=".5" y=".5" width="1279" height="149" rx="18" fill="${c.bg2}" stroke="${c.l1}"/>${l.map(([a, b, mono], i) => `<g transform="translate(${40 + i * 305} 30)"><rect x=".5" y=".5" width="269" height="81" rx="14" fill="${i === 3 ? c.acc : c.s1}" stroke="${i === 3 ? c.acc : c.l1}"/>${T(20, 36, i === 3 ? c.acci : c.ink, 17, a, mono ? 'font-family="JB"' : D('font-weight="600"'))}${T(20, 62, i === 3 ? c.acci : c.i3, 14.5, b)}${i < 3 ? T(282, 50, c.acct, 22, '›', 'font-weight="600"') : ''}</g>`).join('')}${T(1240, 134, c.i3, 13, 'chaque couche remplace la précédente', 'text-anchor="end"')}`);
  },
  steps(c, pairs) {
    const w = (1280 - (pairs.length - 1) * 14) / pairs.length;
    return doc(1280, 190, pairs.map((p) => p.join(' : ')).join('. '), pairs.map(([t, d], i) => `<g transform="translate(${(i * (w + 14)).toFixed(1)} 0)"><rect x=".5" y=".5" width="${(w - 1).toFixed(1)}" height="189" rx="18" fill="${c.bg2}" stroke="${c.l1}"/>${T(22, 44, c.acct, 15, `0${i + 1}`, D('font-weight="600"'))}${T(22, 80, c.ink, 21, t, D('font-weight="600"'))}${wrap(d, 24).map((l, j) => T(22, 112 + j * 22, c.i2, 15, l)).join('')}</g>`).join(''));
  },
};
