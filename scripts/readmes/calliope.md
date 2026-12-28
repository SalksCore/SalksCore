![Calliope](docs/salks.svg)

# Logiciel gratuit pour créer ses fiches du bac de français

Prépare ton oral ou ta dissertation dans le navigateur, sans créer de compte. Le studio affiche le PDF pendant la rédaction. Tu peux conserver une version Word modifiable ou imprimer le document.

**Next.js · PDF.js · jsPDF · DOCX**

[Site du projet](https://calliope.salks.me) · [Guide technique](docs/guide.md) · [Signaler un problème](https://github.com/SalksCore/calliope/issues)

<picture><source media="(prefers-color-scheme: dark)" srcset="docs/accueil-dark.png"><img src="docs/accueil.png" alt="Accueil de Calliope" width="100%"></picture>

## Choisir une fiche

| Besoin | Format | Exemple guidé |
| --- | --- | --- |
| Préparer un texte à l’oral | Explication linéaire | [Repérer les mouvements](https://calliope.salks.me/guides/explication-lineaire/) |
| Réviser une œuvre intégrale | Dissertation | [Construire ses arguments](https://calliope.salks.me/guides/dissertation/) |
| Justifier une interprétation | Tableau d’explicitation | [Relier citation et procédé](https://calliope.salks.me/guides/citations/) |

[Créer ma fiche](https://calliope.salks.me/fiches/)

<picture><source media="(prefers-color-scheme: dark)" srcset="docs/atelier-dark.png"><img src="docs/atelier.png" alt="Choix des trois formats dans le studio Calliope" width="100%"></picture>

## Installation

Node.js 20.9 ou plus récent et npm suffisent. Le script de préparation copie le moteur de prévisualisation PDF.

```sh
npm ci
npm run dev
```

## Premier essai

Choisis un exemple, remplace le titre et ajoute une citation. Vérifie le rendu dans Aperçu, puis exporte en PDF et en Word. Télécharge une sauvegarde JSON avant de changer de navigateur ou d’effacer les données du site.

## Ressources

- [Ce qu'elle fait](docs/guide.md#ce-quelle-fait)
- [Le design du PDF](docs/guide.md#le-design-du-pdf)
- [Utiliser Calliope](docs/guide.md#utiliser-calliope)
- [Lancer en local](docs/guide.md#lancer-en-local)
- [Mettre en ligne](docs/guide.md#mettre-en-ligne)
- [Comment c'est construit](docs/guide.md#comment-cest-construit)
- [Contribuer](docs/guide.md#contribuer)
- [Licence](docs/guide.md#licence)

[Licence](LICENSE) · [Salks](https://salks.me/fr) · Discord **salkscore**
