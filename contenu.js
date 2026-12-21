// ============================================================
//  C'EST ICI QUE TU MODIFIES LE CONTENU DU SITE
//  Modifie les textes entre guillemets "...", sauvegarde, c'est tout.
//  Les images vont dans le dossier images/, les vidéos dans videos/
// ============================================================

const SITE = {

  nom: "Miel de la Charmille",

  // Page d'accueil (haut de page)
  accueil: {
    titre: "Le miel de nos ruches, en Lorraine.",
    texte: "Récolté et mis en pot par Régis Debreux, apiculteur amateur à Mont-Saint-Martin.",
    image: "cadre-miel.webp",
  },

  // Les repères sous la photo d'accueil
  reperes: [
    { titre: "Le pot de 500 g", texte: "7 €" },
    { titre: "Les 3 pots", texte: "20 €" },
    { titre: "Ruchers", texte: "Boismont et Mont-Saint-Martin" },
    { titre: "Réservation", texte: "Par message" },
  ],

  // Les étapes "De la ruche au pot" (page d'accueil)
  etapes: [
    { titre: "Les cadres", texte: "Quand les alvéoles sont recouvertes de cire, le miel est prêt.", image: "cadre.webp" },
    { titre: "L'extraction", texte: "Les cadres tournent dans l'extracteur et le miel sort des alvéoles.", image: "extraction.webp" },
    { titre: "Le filtrage", texte: "Le miel est filtré, puis laissé au repos.", image: "filtrage.webp" },
    { titre: "La mise en pot", texte: "Chaque pot est rempli, pesé et étiqueté.", image: "miel-cremeux.webp" },
  ],

  // "Comment réserver" (page Réserver)
  commande: [
    { titre: "Choisissez", texte: "Repérez le miel qui vous plaît et le nombre de pots." },
    { titre: "Réservez", texte: "Envoyez-nous un message : nous vous confirmons la disponibilité." },
    { titre: "Retirez", texte: "Nous convenons ensemble du lieu et du moment." },
    { titre: "Payez", texte: "En espèces, avec PayPal ou avec Wero." },
  ],

  // Adresse de l'API des balances, utilisée par admin.html (voir balance/LISEZMOI.md)
  // ex: "https://balance-ruche.TON-COMPTE.workers.dev"
  balances: "",

  // Coordonnées affichées en bas de page (laisse "" pour masquer une ligne)
  contact: {
    texte: "Une question, une envie de miel ? Écrivez-nous en message privé sur Facebook.",
    telephone: "",                // ex: "06 12 34 56 78"
    email: "",                    // ex: "contact@exemple.fr"
    lieu: "Boismont et Mont-Saint-Martin, en Lorraine",
    facebook: "https://www.facebook.com/profile.php?id=100072728854078",
  },

  // ------------------------------------------------------------
  //  MENTIONS LÉGALES (page mentions-legales.html, lien en bas de page)
  //  Une ligne laissée à "" n'est pas affichée. Comme le site propose
  //  du miel à la vente, adresse, téléphone et email sont à remplir.
  // ------------------------------------------------------------
  mentions: {
    responsable: "Régis Debreux",
    adresse: "",                  // À COMPLÉTER, ex: "1 rue des Tilleuls, 54350 Mont-Saint-Martin"
    telephone: "",                // À COMPLÉTER, ex: "06 12 34 56 78"
    email: "",                    // À COMPLÉTER, ex: "contact@exemple.fr"
    siret: "",                    // s'il y en a un
  },

  // ------------------------------------------------------------
  //  PRODUITS : un bloc { ... }, par miel. Copie-colle pour en ajouter.
  //  dispo : true = disponible, false = épuisé (affiche "Épuisé")
  //  image : nom du fichier dans images/ (ou "" pour aucune photo)
  // ------------------------------------------------------------
  produits: [
    {
      nom: "Miel crémeux d'été 2026",
      description: "Un miel à la texture onctueuse, qui fond en bouche. Idéal sur une tartine.",
      prix: "7 € le pot de 500 g",
      dispo: true,
      image: "pot-ete.webp",
    },
    {
      nom: "Miel crémeux de printemps 2026",
      description: "La première récolte de l'année, elle aussi en version crémeuse.",
      prix: "7 € le pot de 500 g",
      dispo: true,
      image: "miel-cremeux.webp",
    },
    {
      nom: "Rayons de miel d'été 2026",
      description: "Le miel dans sa cire, tel qu'il sort de la ruche.",
      prix: "Prix au kg indiqué sur l'étiquette",
      dispo: true,
      image: "rayon.webp",
    },
  ],

  // Promotion affichée au-dessus des miels (laisse "" pour la masquer)
  promo: "3 pots de miel crémeux = 20 €",

  // ------------------------------------------------------------
  //  PAIEMENT (page Réserver)
  //  wero : numéro de téléphone lié à Wero. Laisse "" pour ne pas
  //         l'afficher : le site invite alors à le demander sur Facebook.
  //  paypal : lien de paiement PayPal (laisse "" pour masquer PayPal)
  // ------------------------------------------------------------
  paiement: {
    wero: "",
    paypal: "https://www.paypal.com/qrcodes/p2pqrc/QGMKTU954NT42",
    autre: "Le paiement en espèces est aussi possible.",
  },

  // ------------------------------------------------------------
  //  ACTUALITÉS : le plus récent EN PREMIER.
  //  Chaque actu peut avoir une photo, une vidéo, ou rien.
  //   image : "nom-du-fichier.jpg"           (dans images/)
  //   video : "nom-du-fichier.mp4"           (dans videos/)
  //        ou un lien YouTube : "https://www.youtube.com/watch?v=XXXXXXXXXXX"
  // ------------------------------------------------------------
  actualites: [
    {
      date: "2026-09-25",
      titre: "Le miel d'été 2026 est là",
      texte: "La récolte d'été est prête, en version crémeuse.",
      image: "",
      video: "",
    },
    {
      date: "2026-06-21",
      titre: "Les pots sont étiquetés",
      texte: "Dernière étape terminée : le collage des étiquettes, bien au frais dans le sous-sol. Le prix ne change pas : 7 € le pot de 500 g. Renseignements et réservations en message privé sur Facebook.",
      image: "etiquettes.webp",
      video: "",
    },
    {
      date: "2026-06-05",
      titre: "Une journée avec les écoliers de Mont-Saint-Martin",
      texte: "Avec les collègues du Rucher École des Trois Rivières, nous avons participé à l'Éco City Raid de la ville. Au programme des ateliers : le cycle de vie de l'abeille, le rôle de la pollinisation et une dégustation de miels locaux. Un beau moment pour sensibiliser les plus jeunes à la protection des pollinisateurs.",
      image: "atelier-ecole.webp",
      video: "",
    },
    {
      date: "2026-05-22",
      titre: "Belle récolte en perspective",
      texte: "La saison s'annonce bien au rucher. Merci à toute l'équipe !",
      image: "ruche.webp",
      video: "",
    },
    {
      date: "2026-03-14",
      titre: "Soirée d'information sur le frelon asiatique",
      texte: "Une très belle soirée organisée par l'Abeille Lorraine, section de Longwy, avec le Grand Longwy, pour bien préparer le piégeage de printemps. Chaque participant est reparti avec un piège.",
      image: "piege-frelons.webp",
      video: "",
    },
    {
      date: "2025-12-13",
      titre: "Marché de Noël au parc Brigidi",
      texte: "Dégustation de miel et discussions autour des abeilles avec les membres du rucher école, à Mont-Saint-Martin.",
      image: "",
      video: "",
    },
    {
      date: "2025-07-29",
      titre: "Merci aux abeilles !",
      texte: "Une petite douceur sucrée en préparation. Merci pour le coup de main, et surtout merci aux abeilles, qui ont butiné sans relâche pour cette récolte.",
      image: "",
      video: "",
    },
  ],

  // ------------------------------------------------------------
  //  À PROPOS
  // ------------------------------------------------------------
  apropos: {
    titre: "Qui suis-je ?",
    image: "rucher.webp",
    paragraphes: [
      "Je m'appelle Régis Debreux et je suis apiculteur amateur à Mont-Saint-Martin, en Lorraine. Mes ruches sont réparties entre Boismont et Mont-Saint-Martin, et je m'en occupe toute l'année pour vous proposer un miel authentique.",
      "Chaque cadre est extrait à la main, le miel est filtré puis mis en pot, sans additif ni transformation.",
      "Avec les membres du Rucher École des Trois Rivières, je participe aussi à des animations pour faire découvrir les abeilles et sensibiliser à leur protection.",
    ],
  },

  // "Une ruche en quelques chiffres" (page À propos) : ordres de grandeur
  chiffres: [
    { titre: "Abeilles en été", texte: "40 000 à 60 000" },
    { titre: "Abeilles en hiver", texte: "Environ 10 000" },
    { titre: "Un cadre de hausse plein de miel", texte: "Environ 2 kg" },
    { titre: "Une ruche en pleine saison", texte: "50 kg et plus" },
  ],

  // Les 3 petites cartes "Ce qui rend notre miel unique"
  valeurs: [
    { titre: "100 % naturel", texte: "Sans additif, ni conservateur. Juste le fruit du travail des abeilles." },
    { titre: "Récolté avec soin", texte: "Chaque cadre est extrait à la main avec des techniques douces." },
    { titre: "Production locale", texte: "Nos ruches sont installées à Boismont et à Mont-Saint-Martin, en Lorraine." },
  ],

  // ------------------------------------------------------------
  //  L'APICULTURE EXPLIQUÉE (section repliable)
  // ------------------------------------------------------------
  apiculture: [
    {
      titre: "Présentation de l'apiculture",
      paragraphes: [
        "L'apiculture, c'est l'élevage des abeilles. Elle permet de récolter des produits naturels comme le miel, la cire, la propolis ou la gelée royale.",
        "Les abeilles vivent en groupe dans une ruche. Au centre, la reine pond les œufs. Les ouvrières nettoient, nourrissent les larves, fabriquent la cire et surtout butinent le nectar des fleurs.",
        "L'apiculteur veille à la bonne santé des abeilles et ne prend que le miel en trop. Les abeilles jouent aussi un rôle essentiel : elles transportent le pollen et permettent aux plantes de se reproduire.",
      ],
    },
    {
      titre: "Comment se fait la récolte ?",
      paragraphes: [
        "La récolte se fait au printemps et en été, après les grandes floraisons. L'apiculteur vérifie que les cadres sont pleins et recouverts de cire : c'est le signe que le miel est prêt.",
        "Les cadres sont emmenés à la miellerie. On retire la fine couche de cire (la désoperculation), puis on les place dans un extracteur : la force centrifuge projette le miel hors des alvéoles.",
        "Le miel est ensuite filtré, laissé au repos, puis mis en pot. Prêt à être dégusté !",
      ],
    },
  ],
};
