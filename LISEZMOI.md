# Site Miel de la Charmille

Site 100 % statique (HTML/CSS/JS), sans base de données ni serveur.
Seule exception : le suivi du poids des ruches, qui passera par une petite API externe (voir plus bas).

## Les pages
`index.html` (accueil), `miels.html`, `actualites.html`, `apropos.html`, `contact.html`, `mentions-legales.html` (lien en bas de page) et `admin.html` (suivi des ruches, hors menu).
Le menu et le pied de page sont communs et se trouvent dans `script.js` : pour ajouter une page, copie un `.html` existant et ajoute une ligne dans la liste `pages` de `script.js`.
Tout le contenu reste dans `contenu.js`.

La police Epilogue est dans `fonts/` (licence libre OFL) : rien ne dépend d'un service extérieur.

## Modifier le contenu
Tout se passe dans **`contenu.js`** : textes, produits, actualités, contact.
- **Nouvelle photo** : mets-la dans `images/`, puis écris son nom dans `contenu.js`.
- **Nouvelle vidéo** : soit un lien YouTube (le plus simple, recommandé), soit un petit fichier `.mp4` dans `videos/` (< 50 Mo idéalement).
- **Nouvelle actualité** : copie un bloc `{ ... }` dans `actualites`, le plus récent en premier. Les couleurs et la grande carte sont automatiques ; sans photo, une abeille est dessinée.
- **Étapes « De la ruche au pot » et repères (prix, pot...)** : blocs `etapes` et `reperes`. Si le prix change, modifie-le dans `reperes` ET dans `produits`.
- **« Une ruche en quelques chiffres »** (page À propos) : bloc `chiffres`.
- **Mentions légales** : bloc `mentions` (adresse, téléphone et email à remplir). Si tu ajoutes une vidéo YouTube, des statistiques ou une carte, la partie « Données personnelles » de `mentions-legales.html` est à revoir.
- **Miel épuisé** : passe `dispo: true` à `dispo: false`.

- **« Comment ça se passe »** (page Réserver) : bloc `commande`.
- **Calcul du total** (page Réserver) : `prixPot` et `lot` dans chaque produit, et l'offre dans `lot: { nombre: 3, prix: 20 }`. Si un prix change, modifie aussi les textes `prix`, `promo` et `reperes`.
- **Envoi direct par SMS ou email** : les boutons apparaissent dès que `contact.telephone` ou `contact.email` est rempli.
- **« L'année au rucher »** : bloc `annee` (12 mois). **« Ouvrez la ruche »** : bloc `ruche`. **« Observez l'abeille »** : bloc `abeilles`. **« Le matériel »** : bloc `materiel`. **« L'apiculture expliquée »** : bloc `apiculture`. **« Bon à savoir »** : bloc `questions`.
- **Titre de l'accueil** : si tu changes `accueil`, change aussi le même texte dans `index.html` (il s'affiche avant le chargement du script).

Les photos du site sont en `.webp` (plus légères), mais un `.jpg` marche aussi. `images/partage.jpg` est l'aperçu affiché quand on partage le site.

Astuce : redimensionne les photos avant (≈ 1200 px de large) pour que le site reste rapide.

## Suivi des ruches (admin)
`admin.html` affiche le poids et la courbe de chaque ruche. La page n'est pas dans le menu : il faut connaître l'adresse.
Aperçu avec des données simulées : `admin.html?demo`.

Tant que `balances` est vide dans `contenu.js`, la page indique que les balances ne sont pas branchées.
- [balance/MATERIEL.md](balance/MATERIEL.md) : ce qu'il faut acheter
- [balance/LISEZMOI.md](balance/LISEZMOI.md) : mise en ligne de l'API, câblage, réglage

## Voir le site sur ton ordi
Double-clique sur `index.html`.

## Mettre en ligne (GitHub Pages)
1. Crée un dépôt GitHub (ex. `miel-charmille`) et envoie-y ces fichiers.
2. Dépôt → **Settings → Pages** → Source : `Deploy from a branch`, branche `main`, dossier `/ (root)` → Save.
3. Le site est dispo sur `https://TON-PSEUDO.github.io/miel-charmille/` après ~1 minute.
4. Chaque modification poussée sur `main` met le site à jour automatiquement.
   (Tu peux aussi éditer `contenu.js` directement sur github.com avec le bouton crayon ✏️.)

## QR code
Génère-le à partir de l'adresse finale (ex. qr-code-generator.com, gratuit, choisir « QR statique » donc sans abonnement).
Si tu prends un nom de domaine plus tard, le QR code restera valable seulement si tu l'as fait avec la bonne adresse :
pense à **prendre le nom de domaine avant d'imprimer les étiquettes**, ou fais le QR avec le domaine dès maintenant.

## Nom de domaine (plus tard)
Le site est aujourd'hui sur `https://thibautdebreux.fr/miel-charmille/`. En cas de changement, remplace cette adresse dans les fichiers `.html` et dans `sitemap.xml`.

Settings → Pages → Custom domain, puis chez le registrar un enregistrement CNAME vers `TON-PSEUDO.github.io`.
