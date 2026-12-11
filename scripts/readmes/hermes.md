<div data-svg="banner:hermes"></div>
<div class="badges" data-svg="badges:238:AGPL-3.0:Node 20+:discord.js 14:Components V2:MySQL 8"></div>
<div class="svgrow"><span data-svg="btn:238:Installer:p"></span><span data-svg="btn:238:Documentation:s"></span><span data-svg="btn:238:Signaler un bug:s"></span></div>

<div data-svg="notice:238:Hermès est maintenant open source. Le bot public de hermes.salks.me est arrêté et le panel web a été retiré : installe ta propre instance, tout se règle dans un fichier."></div>

## Ce qu'il fait

<div data-svg="features:hermes"></div>

| Module | Commandes | En bref |
| --- | --- | --- |
| **Commandes clients** | `/tickets installer` · `/commande infos · devis · valider · avancement · livrer · fermer` | Formulaire de commande, un salon par client, devis, carte d'avancement, livraison et avis publié. |
| **Vérification** | `/verification installer · panneau · valider · tester` | Captcha en image ou simple bouton, en message privé ou dans un salon, expulsion des non-vérifiés après un délai. |
| **Bienvenue** | `/bienvenue test · fond · fond-defaut` | Image générée avec l'avatar, le pseudo et le numéro du membre, rôle automatique. |
| **Modération** | `/avertir` · `/avertissements` · `/exclure` · `/expulser` · `/bannir` · `/clear` | Avertissements gardés en base, timeout automatique au-delà d'un seuil, salon de logs. |
| **Automodération** | réglée dans le fichier | Anti-spam, invitations, liens, mots interdits, mentions de masse, majuscules. |
| **Réseaux** | `/reseaux ajouter · liste · retirer · tester` | Annonce les nouvelles publications YouTube, Twitch, X, Instagram, via RSS ou RSSHub. |
| **Mini-jeux** | `/pileouface` · `/de` · `/8ball` · `/pfc` · `/morpion` | Pour animer le serveur. |

## Le parcours d'une commande

<div data-svg="flow"></div>

À la fermeture, la transcription part dans le salon de logs et le ticket est effacé de la base.

## Installation

### Ce qu'il te faut

- **Node.js 20** ou plus récent.
- **MySQL 8** ou **MariaDB 10.6+** (XAMPP convient en local).
- Une application Discord.

### 1. Créer le bot sur Discord

1. Va sur le [portail développeur de Discord](https://discord.com/developers/applications) et crée une application.
2. Onglet **Bot** : copie le **token**, active les intents **Server Members** et **Message Content**.
3. Onglet **General Information** : copie l'**Application ID**.

### 2. Installer le code

```bash
git clone https://github.com/SalksCore/hermes-bot.git hermes
cd hermes
npm ci
cp .env.example .env
cp hermes.config.example.json hermes.config.json
```

### 3. Remplir `.env`

| Variable | Rôle |
|---|---|
| `DISCORD_TOKEN`, `DISCORD_CLIENT_ID` | Identité du bot |
| `DEV_GUILD_ID` | Serveur de test : les commandes y apparaissent tout de suite |
| `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` | Connexion MySQL |
| `HERMES_CONFIG` | Chemin du fichier de configuration (`hermes.config.json` par défaut) |
| `RSSHUB_URL`, `SOCIAL_POLL_MINUTES` | Veille des réseaux sociaux (facultatif) |

### 4. Lancer

```bash
npm run build
npm start            # ou npm run dev pendant le développement
```

La base et ses tables sont créées au premier démarrage.

### 5. Inviter le bot

Remplace `CLIENT_ID` dans ce lien :

```
https://discord.com/oauth2/authorize?client_id=CLIENT_ID&scope=bot+applications.commands&permissions=1374658358358
```

Puis, sur ton serveur : `/tickets installer` et `/verification installer` créent les salons et les rôles.

## Configuration

Tout ce que réglait le panel se trouve dans `hermes.config.json` :

```jsonc
{
  "defaults": {                       // tous les serveurs
    "color": "#9B7DFF",
    "automod": { "enabled": true, "antiInvite": true }
  },
  "guilds": {
    "123456789012345678": {           // un serveur, par son ID
      "staffRoleId": "234567890123456789",
      "welcome": { "enabled": true, "channelId": "456789012345678901" },
      "tickets": { "reviewChannelId": "567890123456789012" }
    }
  },
  "blockedGuilds": []                 // serveurs ignorés
}
```

<div data-svg="layers"></div>

- Le fichier est **relu dès qu'il change**, sans redémarrage.
- Une erreur de syntaxe est signalée dans les logs et l'ancienne configuration est gardée.
- Chaque valeur est vérifiée : un ID mal formé, une couleur invalide ou un mauvais type est ignoré.

| Clé | Rôle |
| --- | --- |
| `color` | Couleur des messages (`#RRGGBB`) |
| `staffRoleId`, `logChannelId` | Rôle du staff, salon des logs |
| `welcome.*` | Salon, textes (`{user}`, `{mention}`, `{server}`, `{count}`), couleur, fond, rôle automatique |
| `verification.*` | Mode (`captcha` ou `button`), rôles, salon, délai d'expulsion |
| `automod.*` | Action (`delete`, `warn`, `timeout`), anti-spam, liens autorisés, mots interdits, exemptions |
| `tickets.*` | Catégories, salon des avis, texte du panneau, formulaire (5 champs au plus) |
| `games.enabled` | Active les mini-jeux |

La liste complète, avec les valeurs par défaut, est dans [`hermes.config.example.json`](hermes.config.example.json).

## Mise en production

```bash
npm ci && npm run build
pm2 start dist/index.js --name hermes
pm2 save
```

Pour mettre à jour : `git pull && npm ci && npm run build && pm2 restart hermes`. Le fichier de configuration se modifie à chaud.

## Données

| Gardé | Jamais gardé |
|---|---|
| Réglages faits par commande, étape et notes des tickets, avertissements, flux suivis, vérifications en cours | Réponses aux formulaires, avis, messages, images |

Quand le bot quitte un serveur, **toutes ses données sont effacées**. La base est la tienne : Salks n'y a pas accès.

## Comment c'est construit

```
src/
├── index.ts          démarrage : configuration, base, Discord
├── commands/         commandes slash
├── modules/          tickets, verification, welcome, automod, social, games
├── lib/              configuration (fichier + base), rendu d'images, utilitaires
└── db/               schéma MySQL et accès
```

## Contribuer

Ouvre une [issue](https://github.com/SalksCore/hermes-bot/issues), puis une pull request depuis une branche. Teste sur un serveur de test (`DEV_GUILD_ID`) et lance `npm run typecheck` avant d'envoyer.

## Licence

[GNU AGPL-3.0](LICENSE) : si tu fais tourner une version modifiée pour d'autres, tu dois leur donner accès à ton code.

<div data-svg="foot:238"></div>
