<div data-svg="banner:calliope"></div>
<div class="badges" data-svg="badges:128:AGPL-3.0:Next.js 16:100 % statique:PDF + Word:Sans compte"></div>
<div class="svgrow"><span data-svg="btn:128:Ouvrir Calliope:p"></span><span data-svg="btn:128:Lancer en local:s"></span><span data-svg="btn:128:Proposer une idée:s"></span></div>

## Ce qu'elle fait

<div data-svg="features:calliope"></div>

| Mode | Pour | Ce que contient la fiche |
|---|---|---|
| **Explication linéaire** | L'oral | Intro et conclusion, problématique, mouvements avec leurs lignes, citations avec procédés et analyse, question de grammaire |
| **Dissertation** | L'écrit | Œuvre, auteur, mouvement, parcours, contexte, résumé, thèmes, citations clés, sujets et plans |
| **Tableau d'explicitation** | Les deux | Une ligne par citation : **Nommer** le procédé, **Citer**, **Justifier** (ligne), **Expliciter** |

Toute fiche, ancienne ou nouvelle, peut aussi s'exporter **en tableau**.

<div data-svg="shots:calliope"></div>

## Le design du PDF

| Réglage | Choix |
|---|---|
| **Modèle** | Calliope, Classique, Encre |
| **Couleur** | Une palette, ou n'importe quelle couleur |
| **Police** | Sans empattement ou à empattement |
| **Taille et espacement** | Petite, moyenne ou grande ; compact ou aéré |
| **Citations et bandeau** | Surlignées ou encadrées, bandeau de titre ou non |

L'aperçu affiche **le vrai PDF**, rendu avec pdf.js à chaque modification.

## Utiliser Calliope

Rien à installer : [calliope.salks.me](https://calliope.salks.me). Tes fiches restent dans ton navigateur. Pour les garder ou changer d'appareil, exporte-les en `.json` et réimporte-les.

## Lancer en local

Il faut **Node.js 20.9** ou plus récent.

```bash
git clone https://github.com/SalksCore/calliope.git
cd calliope
npm install
npm run dev          # http://localhost:3000
```

## Mettre en ligne

```bash
npm run build        # site 100 % statique dans out/
```

Pose le dossier `out/` sur n'importe quel hébergeur de fichiers. Le site officiel tourne sur Cloudflare. Le pied de page et les pages légales viennent du kit commun des sites Salks (`src/components/salks`) : remplace-les par les tiens si tu héberges ta copie.

## Comment c'est construit

| Fichier | Rôle |
|---|---|
| `src/lib/fiche.ts` | Les trois modes et la conversion en tableau |
| `src/lib/blocks.ts` | Met une fiche à plat : l'aperçu, le PDF et le Word lisent ces blocs |
| `src/lib/design.ts`, `templates.ts` | Modèles, palette, police, taille |
| `src/lib/pdf.ts`, `docx.ts` | Exports avec [jsPDF](https://github.com/parallax/jsPDF) et [docx](https://github.com/dolanmiu/docx), chargés au clic |
| `src/components/editor/` | Le studio, les formulaires et l'aperçu fidèle |

Next.js 16 (export statique), React 19, TypeScript. Aucun appel à un service tiers, aucune donnée envoyée.

## Contribuer

Tout est dans [CONTRIBUTING.md](CONTRIBUTING.md), y compris comment ajouter un mode de fichage. Les idées vont dans les [issues](https://github.com/SalksCore/calliope/issues).

## Licence

[GNU AGPL-3.0](LICENSE). Les versions publiées avant décembre 2026 restent sous MIT.

<div data-svg="foot:128"></div>
