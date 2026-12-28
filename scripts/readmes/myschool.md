![MySchool](docs/salks.svg)

# Une feuille scannée retrouve sa place dans le classeur

MySchool utilise le numéro de page et la référence du cours pour organiser les scans. L’application Flutter permet ensuite de parcourir les matières, de déplacer une séance et de rechercher un mot dans les documents.

**Flutter · Supabase · OCR**

[Site du projet](https://myschool.salks.me) · [Guide technique](docs/guide.md) · [Signaler un problème](https://github.com/SalksCore/MySchool/issues)

## Installation

Installe Flutter, configure Supabase puis vérifie la connexion à un scanner AirScan ou Mopria. Le guide décrit les réglages Windows et Android.

```sh
flutter pub get
flutter test
flutter run -d windows
```

## Premier essai

Crée une matière et un chapitre. Scanne deux feuilles identifiées dans le désordre, puis contrôle la pagination et retrouve la séance avec la recherche.

## Ressources

- [Ce qu'il fait](docs/guide.md#ce-quil-fait)
- [L'identifiant](docs/guide.md#lidentifiant)
- [Installation](docs/guide.md#installation)
- [Premier usage](docs/guide.md#premier-usage)
- [Comment c'est construit](docs/guide.md#comment-cest-construit)
- [Sécurité et vie privée](docs/guide.md#sécurité-et-vie-privée)
- [Dépannage](docs/guide.md#dépannage)
- [Contribuer](docs/guide.md#contribuer)
- [Licence](docs/guide.md#licence)

[Licence](LICENSE) · [Salks](https://salks.me/fr) · Discord **salkscore**
