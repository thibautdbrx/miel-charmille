# Balances connectées

Chaque balance envoie une mesure par heure à une petite API chez Cloudflare. La page `admin.html` lit cette API.
Aucun port à ouvrir sur la box : toutes les connexions partent de chez toi.

- `api/` : l'API (Cloudflare Worker + base D1)
- `esp32/calibration/` : programme à lancer une fois pour régler la balance
- `esp32/balance/` : programme définitif

## Matériel pour une ruche
- Carte DFRobot FireBeetle 2 ESP32-E (DFR0654), avec connecteur batterie et charge par USB
- Kit de 4 capteurs de 50 kg (demi-pont) + module HX711
- Sonde de température DS18B20 étanche
- Batterie LiPo 3,7 V 2000 mAh, connecteur JST PH 2.0
- Résistance de 4,7 kΩ, fils, connecteurs, plaque à souder
- Boîtier étanche IP65 et 2 presse-étoupes
- 2 plaques de contreplaqué extérieur (18 mm) ou un cadre métallique, 4 supports de capteurs, visserie inox

Recharge la batterie à l'intérieur : une LiPo ne se charge pas sous 0 °C.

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

| Élément | ESP32 |
|---|---|
| HX711 DT | GPIO25 (D2) |
| HX711 SCK | GPIO26 (D3) |
| HX711 VCC / GND | 3V3 / GND |
| Sonde DS18B20, données | GPIO4 (D12), avec une résistance de 4,7 kΩ vers 3V3 |
| Sonde DS18B20 VCC / GND | 3V3 / GND |

Les 4 capteurs de 50 kg (3 fils chacun) se relient en pont complet sur E+, E-, A+ et A- du HX711.
Les couleurs varient selon les fabricants : suis le schéma de ton vendeur.

Alimente tout en 3V3, jamais depuis VCC. Vérifie la polarité de la batterie avant de la brancher : elle varie selon les marques.

## 3. Régler et installer
1. Dans l'IDE Arduino, ajoute les cartes « esp32 » et les bibliothèques HX711 (bogde), OneWire et DallasTemperature.
2. Lance `calibration` et suis les consignes en haut du fichier.
3. Copie `config.exemple.h` en `config.h`, puis remplis Wi-Fi, adresse, jeton, `RUCHE`, `TARE` et `FACTEUR`.
   Chaque balance a son propre numéro `RUCHE` (1, 2, 3...) et ses propres réglages.
4. Envoie `balance` sur la carte. Le moniteur série (115200 bauds) doit afficher `Réponse du serveur : 201`.

L'ESP32 ne capte que le Wi-Fi 2,4 GHz. Teste la réception à l'emplacement de la ruche avant de tout fixer.

## 4. Voir les ruches
Dans `contenu.js`, mets l'adresse de l'API dans `balances`, sans `/mesures`.
Ouvre ensuite `https://ADRESSE-DU-SITE/admin.html` : la page n'est dans aucun menu. Une nouvelle ruche apparaît dès sa première mesure.
Aperçu avec des données simulées : `admin.html?demo`.

## Qui peut voir quoi
La page est hors menu et ignorée par les moteurs de recherche, mais elle n'est pas protégée :
quelqu'un qui connaît l'adresse, ou qui lit le dépôt GitHub, peut voir les poids.
Seul l'envoi des mesures est protégé, par le jeton. N'écris jamais l'emplacement des ruches.
