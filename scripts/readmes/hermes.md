![Hermès](docs/salks.svg)

# Un espace client par commande Discord

Un freelance reçoit une demande, fait valider son devis et livre ses fichiers dans le même salon. Chaque installation appartient à la personne qui héberge le bot.

**Commandes et devis · Vérification · Accueil · Modération**

[Site du projet](https://hermes.salks.me) · [Guide technique](docs/guide.md) · [Signaler un problème](https://github.com/SalksCore/hermes-bot/issues)

## Installation

Installe le bot sur un serveur de test avec MySQL. Renseigne le fichier de configuration et les secrets Discord en suivant le guide.

```sh
npm ci
npm run typecheck
npm run build
```

## Premier essai

Crée le panneau avec /tickets installer. Depuis un compte de test, ouvre une commande puis vérifie que seuls le client et les rôles prévus voient le salon. Essaie ensuite un devis et une livraison.

## Ressources

- [Ce qu'il fait](docs/guide.md#ce-quil-fait)
- [Le parcours d'une commande](docs/guide.md#le-parcours-dune-commande)
- [Installation](docs/guide.md#installation)
- [Configuration](docs/guide.md#configuration)
- [Mise en production](docs/guide.md#mise-en-production)
- [Données](docs/guide.md#données)
- [Comment c'est construit](docs/guide.md#comment-cest-construit)
- [Contribuer](docs/guide.md#contribuer)
- [Licence](docs/guide.md#licence)

[Licence](LICENSE) · [Salks](https://salks.me/fr) · Discord **salkscore**
