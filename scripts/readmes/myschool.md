<div data-svg="banner:myschool"></div>
<div class="badges" data-svg="badges:192:AGPL-3.0:Flutter 3.24+:Windows · Android:Supabase:Hors ligne"></div>
<div class="svgrow"><span data-svg="btn:192:Installer:p"></span><span data-svg="btn:192:Le site:s"></span><span data-svg="btn:192:Signaler un bug:s"></span></div>

## Ce qu'il fait

<div data-svg="features:myschool"></div>

| | |
|---|---|
| **Numérisation** | Pilote un scanner Wi-Fi compatible AirScan / Mopria (eSCL) en HTTP, sans pilote. Redressement, recadrage, couleurs, recto et verso. Une case « Enchaîner » relance le scan pour numériser un chapitre d'une traite. |
| **Rangement automatique** | L'OCR lit l'identifiant et le numéro de page. Matière, thème, chapitre et séance sont créés à la volée : tu vérifies, tu enregistres. |
| **Le classeur** | Intercalaires par matière, thèmes, chapitres, séances et annexes. Glisser-déposer avec renumérotation propre des identifiants. |
| **Recherche** | Dans le texte de tous tes cours et dans les identifiants, côté serveur. |
| **Fiches de révision** | Sur PC, une séance, un chapitre ou un thème devient une fiche rédigée par Claude Code, consultable ensuite sur le téléphone. |
| **Emploi du temps** | Semaine A et semaine B comprises. |
| **Hors ligne** | Une page qui ne part pas attend dans une file locale et repart dans l'ordre dès que le serveur répond. |
| **Dépôt libre** | Sujets de DS, corrigés, photos de tableau : n'importe quel fichier, jusqu'à 50 Mo. |

## L'identifiant

<div data-svg="ident"></div>

Tu l'écris en haut de chaque feuille, au stylo. Le numéro de page va dans la marge. Les confusions classiques de l'OCR (`5` / `S`, `0` / `O`, tirets) sont corrigées, et la lecture est alors marquée « incertaine » pour que tu vérifies.

## Installation

### Ce qu'il te faut

- **Flutter 3.24** ou plus récent, avec les cibles Windows et/ou Android.
- Un compte **Supabase** (l'offre gratuite suffit : 500 Mo de base, 1 Go de fichiers).
- Pour numériser : un scanner ou une imprimante multifonction **Wi-Fi compatible AirScan / Mopria**.
- Pour les fiches de révision (PC seulement) : **Claude Code**.

### 1. Créer le projet Supabase

1. Crée un projet sur [supabase.com](https://supabase.com).
2. Ouvre l'**éditeur SQL** et exécute, dans l'ordre :
   - `supabase/schema.sql` : tables, vue de navigation, fonctions de recherche et de renumérotation, règles d'accès (RLS) ;
   - `supabase/storage_policies.sql` : le bucket privé `myschool` et ses règles.
3. Dans **Project Settings › API**, relève l'**URL du projet** et la clé **publishable** (anon).
4. Lance l'application, crée ton compte, puis désactive les nouvelles inscriptions (**Authentication › Sign In / Providers**). MySchool est pensé pour un élève par projet.

### 2. Configurer l'application

```bash
git clone https://github.com/SalksCore/MySchool.git
cd MySchool
flutter pub get
cp lib/core/env.example.dart lib/core/env.dart
```

Ouvre `lib/core/env.dart` et colle l'URL et la clé du projet. Ce fichier est ignoré par git.

### 3. Lancer

```bash
flutter test               # 26 tests sur l'identifiant
flutter run -d windows     # ou : flutter run -d android
```

### 4. Installer pour de bon

| Cible | Commande | Résultat |
|---|---|---|
| **Windows** | `flutter build windows --release`, puis compiler `windows/installer/myschool.iss` avec [Inno Setup](https://jrsoftware.org/isinfo.php) | Un installeur `MySchool-Setup.exe` |
| **Android** | `flutter build apk --release` | Un `.apk` à installer sur le téléphone |

### 5. Brancher le scanner

Le scanner doit être sur le **même réseau Wi-Fi**, avec AirPrint / Mopria actif (le réglage d'usine en général). MySchool le trouve tout seul (mDNS, `_uscan._tcp`). Si ton routeur bloque la découverte, saisis son adresse IP dans **Réglages › Scanner** : elle est mémorisée.

### 6. Les fiches de révision (PC)

Installe [Claude Code](https://claude.com/claude-code) et connecte-toi : `claude --version` doit répondre. MySchool envoie le texte des fiches choisies à `claude -p` et affiche la réponse au fil de l'eau. Sur Android, les fiches déjà générées restent consultables.

## Premier usage

1. **Réglages** : crée l'année scolaire et tes matières. Le code de matière (`HIST`, `MATHS`…) est celui que tu écris sur les feuilles.
2. **Numériser** : pose la feuille, lance, vérifie ce que la lecture propose, enregistre.
3. Le thème, le chapitre et la séance se créent tout seuls : rien à saisir à l'avance.

## Comment c'est construit

```
eSCL 300 dpi couleur
  → redressement, recadrage, couleurs           opencv_dart
  → OCR de l'en-tête et de la marge             identifiant + page
  → formulaire pré-rempli, que tu valides
  → OCR de la page entière                      recherche et révisions
  → JPEG → Supabase Storage · métadonnées → Postgres
```

| Dossier | Rôle |
|---|---|
| `lib/core/` | Identifiant, thème, état partagé, configuration |
| `lib/data/` | Postgres, Storage, cache des images (300 Mo), file d'attente hors ligne |
| `lib/services/` | Scanner eSCL, traitement d'image, OCR (ML Kit sur Android, `Windows.Media.Ocr` sur PC), Claude Code |
| `lib/ui/` | Classeur, numérisation, visionneuse, révisions, emploi du temps, recherche, réglages |
| `supabase/` | Schéma, fonctions SQL et règles d'accès |
| `windows/` | Canal OCR natif (C++) et installeur Inno Setup |

## Sécurité et vie privée

- Toutes les tables sont protégées par RLS : chaque ligne appartient au compte qui l'a créée.
- Les fichiers sont dans un bucket **privé**, lisibles seulement par le compte qui les a envoyés.
- Aucun serveur tiers : tout reste dans **ton** projet Supabase. Seule exception, si tu génères une fiche de révision : le texte des cours choisis part chez Claude, par ton propre Claude Code.

## Dépannage

| Symptôme | Piste |
|---|---|
| Le scanner n'est pas trouvé | Saisis son IP dans les réglages ; vérifie qu'il est sur le même Wi-Fi. |
| « Scanner occupé » | Un seul travail à la fois : attends quelques secondes ou redémarre le scanner. |
| Un fichier ne s'envoie pas | Vérifie que `storage_policies.sql` a bien été exécuté. |
| La génération de fiche échoue | `claude --version` doit répondre dans un terminal. |

## Contribuer

Ouvre une [issue](https://github.com/SalksCore/MySchool/issues) pour décrire le bug ou l'idée, puis une pull request depuis une branche. `flutter analyze` et `flutter test` doivent passer.

## Licence

[GNU AGPL-3.0](LICENSE) : tu peux utiliser, modifier et partager MySchool. Si tu fais tourner une version modifiée pour d'autres, tu dois leur donner accès à ton code.

<div data-svg="foot:192"></div>
