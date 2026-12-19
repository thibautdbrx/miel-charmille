# Balances connectées

Une carte ESP32 sur secteur pèse toutes les ruches une fois par heure et envoie les mesures à une petite API chez Cloudflare. La page `admin.html` lit cette API.
Aucun port à ouvrir sur la box : toutes les connexions partent de chez toi.

- `api/` : l'API (Cloudflare Worker + base D1)
- `esp32/calibration/` : programme à lancer une fois pour régler la balance
- `esp32/balance/` : programme définitif

## Matériel
La liste d'achat complète, avec les prix, est dans [MATERIEL.md](MATERIEL.md).

**Sécurité** : le 230 V et l'alimentation restent à l'intérieur. Seule la basse tension va jusqu'aux ruches.
S'il n'y a qu'une prise extérieure : prise étanche protégée par un différentiel 30 mA, alimentation dans un coffret étanche.

## 1. Mettre l'API en ligne
Il faut un compte Cloudflare gratuit et Node.js. Dans un terminal, depuis `balance/api` :

1. `npx wrangler login`
2. `npx wrangler d1 create balance-ruche`, puis copie le `database_id` affiché dans `wrangler.toml`
3. `npx wrangler d1 execute balance-ruche --remote --file=schema.sql`
4. `openssl rand -hex 32` : c'est ton jeton secret, garde-le pour l'étape 3 plus bas
5. `npx wrangler deploy` : l'adresse de l'API s'affiche
6. `npx wrangler secret put JETON_BALANCE`, puis colle le jeton

Le jeton ne va jamais dans git ni dans `contenu.js`.

## 2. Câbler

| Ruche | HX711 DT | HX711 SCK |
|---|---|---|
| 1 | GPIO25 | GPIO26 |
| 2 | GPIO32 | GPIO33 |
| 3 | GPIO18 | GPIO19 |
| 4 | GPIO22 | GPIO23 |

- Chaque HX711 : VCC sur 3V3 (jamais 5 V), GND sur GND.
- Sonde DS18B20 : données sur GPIO4 avec la résistance de 4,7 kΩ vers 3V3, VCC sur 3V3, GND sur GND.
- Alimentation : 5 V sur la broche 5V (ou VIN) et GND, ou simplement par la prise USB.
  Règle le convertisseur sur 5 V avant de le relier à la carte, et ne branche pas l'USB en même temps.
- Place chaque HX711 au plus près de sa ruche : les fils des capteurs doivent rester courts.

Les 4 capteurs de 50 kg (3 fils chacun) se relient en pont complet sur E+, E-, A+ et A- du HX711.
Les couleurs varient selon les fabricants : suis le schéma de ton vendeur.

## 3. Régler et installer
1. Dans l'IDE Arduino, ajoute les cartes « esp32 » et les bibliothèques HX711 (bogde), OneWire et DallasTemperature.
2. Lance `calibration` et suis les consignes en haut du fichier.
3. Copie `config.exemple.h` en `config.h`, puis remplis Wi-Fi, adresse et jeton.
   Dans `RUCHES`, garde une ligne par ruche avec sa `tare` et son `facteur`.
4. Envoie `balance` sur la carte. Le moniteur série (115200 bauds) doit afficher `Réponse du serveur : 201` pour chaque ruche.

En cas de coupure de courant ou de Wi-Fi, la carte repart toute seule et réessaie toutes les 5 minutes.

L'ESP32 ne capte que le Wi-Fi 2,4 GHz. Teste la réception à l'emplacement de la ruche avant de tout fixer.

## 4. Voir les ruches
Dans `contenu.js`, mets l'adresse de l'API dans `balances`, sans `/mesures`.
Ouvre ensuite `https://ADRESSE-DU-SITE/admin.html` : la page n'est dans aucun menu. Une nouvelle ruche apparaît dès sa première mesure.
Aperçu avec des données simulées : `admin.html?demo`.

## Qui peut voir quoi
La page est hors menu et ignorée par les moteurs de recherche, mais elle n'est pas protégée :
quelqu'un qui connaît l'adresse, ou qui lit le dépôt GitHub, peut voir les poids.
Seul l'envoi des mesures est protégé, par le jeton. N'écris jamais l'emplacement des ruches.
