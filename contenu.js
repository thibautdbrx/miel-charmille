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
    image: "tournesols.webp",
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
    { titre: "Choisissez", texte: "Indiquez vos quantités : le message se prépare tout seul." },
    { titre: "Envoyez", texte: "Collez le message dans la conversation : nous vous confirmons la disponibilité." },
    { titre: "Retirez", texte: "Nous convenons ensemble du lieu et du moment." },
    { titre: "Payez", texte: "En espèces, avec PayPal ou avec Wero." },
  ],

  // ------------------------------------------------------------
  //  L'ANNÉE AU RUCHER (page d'accueil) : un bloc par mois, de janvier à décembre.
  //  abeilles : taille d'une colonie, en ordre de grandeur (dessine la courbe)
  // ------------------------------------------------------------
  annee: [
    { mois: "Janvier", abeilles: 10000, titre: "Serrées autour de la reine", texte: "Les abeilles forment une grappe et font vibrer leurs muscles pour se tenir chaud. L'apiculteur les dérange le moins possible." },
    { mois: "Février", abeilles: 10000, titre: "Les premières sorties", texte: "Dès qu'il fait assez doux, quelques abeilles sortent. Le noisetier leur offre un des premiers pollens de l'année." },
    { mois: "Mars", abeilles: 14000, titre: "Le réveil de la ruche", texte: "Les saules fleurissent et la reine pond de plus en plus. On surveille les provisions et on piège les reines de frelon asiatique." },
    { mois: "Avril", abeilles: 25000, titre: "La colonie grandit", texte: "Le colza, les arbres fruitiers et les pissenlits sont en fleur. L'apiculteur ouvre ses ruches et ajoute les premières hausses, où ira le miel." },
    { mois: "Mai", abeilles: 42000, titre: "La saison des essaims", texte: "Une ruche trop pleine peut se diviser : l'ancienne reine part avec une partie des abeilles pour fonder une autre colonie." },
    { mois: "Juin", abeilles: 60000, titre: "La ruche au complet", texte: "La colonie est à son maximum. En pleine saison, une reine peut pondre jusqu'à 2 000 œufs par jour." },
    { mois: "Juillet", abeilles: 55000, titre: "Le temps de la récolte d'été", texte: "Tilleuls, ronces et tournesols ont rempli les hausses. Quand les alvéoles sont fermées par la cire, le miel est mûr." },
    { mois: "Août", abeilles: 42000, titre: "Après la récolte", texte: "Les fleurs se font plus rares. L'apiculteur retire les hausses et protège ses colonies contre le varroa, un parasite." },
    { mois: "Septembre", abeilles: 30000, titre: "Les abeilles d'hiver", texte: "Celles qui naissent maintenant vivront plusieurs mois, contre quelques semaines en été. Elles porteront la colonie jusqu'au printemps." },
    { mois: "Octobre", abeilles: 20000, titre: "Les dernières fleurs", texte: "Le lierre donne le dernier grand festin. L'apiculteur vérifie que chaque ruche a assez de provisions." },
    { mois: "Novembre", abeilles: 13000, titre: "La ruche ralentit", texte: "Le froid arrive et les sorties s'espacent. La grappe se forme au milieu des réserves de miel." },
    { mois: "Décembre", abeilles: 10000, titre: "Le grand repos", texte: "La reine ne pond presque plus. Pendant ce temps, l'apiculteur nettoie et répare son matériel." },
  ],

  // ------------------------------------------------------------
  //  LA RUCHE À EXPLORER (page À propos), de haut en bas.
  //  L'ordre et le nombre d'éléments suivent le dessin : ne change que les textes.
  // ------------------------------------------------------------
  ruche: [
    { nom: "Le toit", texte: "Il protège la ruche de la pluie et du vent. On l'enlève en premier, sans gestes brusques." },
    { nom: "Le couvre-cadres", texte: "Un simple plateau posé sur les cadres. Il garde la chaleur et évite que les abeilles collent le toit." },
    { nom: "La hausse", texte: "Le grenier à miel. C'est ici que les abeilles stockent le surplus, et c'est la seule partie que l'on récolte." },
    { nom: "La grille à reine", texte: "Les ouvrières passent, la reine non : elle est trop grande. Les cadres de la hausse restent ainsi sans œufs." },
    { nom: "Le corps", texte: "La maison de la colonie. La reine y pond, les jeunes y grandissent, et les réserves pour l'hiver y restent." },
    { nom: "Le plancher", texte: "Il porte toute la ruche. Son ouverture sert de porte d'entrée, surveillée par les abeilles gardiennes." },
  ],

  // ------------------------------------------------------------
  //  L'ABEILLE À EXPLORER (page À propos)
  //  zone : partie du dessin, à ne pas changer. Les zones possibles sont
  //  antennes, tete, yeux, langue, thorax, ailes, pattes, abdomen, dard.
  // ------------------------------------------------------------
  abeilles: [
    {
      forme: "ouvriere", nom: "L'ouvrière",
      texte: "12 à 15 mm. Presque toute la colonie : elle nettoie, nourrit, bâtit, garde l'entrée, puis butine.",
      parties: [
        { zone: "antennes", nom: "Les antennes", texte: "Son nez et ses doigts à la fois. Elles lui servent à sentir, à toucher et à s'orienter dans le noir de la ruche." },
        { zone: "yeux", nom: "Les yeux", texte: "Deux grands yeux à facettes, plus trois petits sur le dessus de la tête. Elle voit les ultraviolets, mais pas le rouge." },
        { zone: "langue", nom: "La langue", texte: "Elle se déplie comme une paille pour aspirer le nectar au fond des fleurs." },
        { zone: "thorax", nom: "Le thorax", texte: "Le moteur. Il renferme les muscles des ailes et des pattes, qui servent aussi à chauffer la ruche." },
        { zone: "ailes", nom: "Les ailes", texte: "Deux paires, accrochées l'une à l'autre en vol. Elles battent environ 200 fois par seconde." },
        { zone: "pattes", nom: "Les corbeilles à pollen", texte: "Sur les pattes arrière, des poils raides retiennent le pollen en petites pelotes, jusqu'au retour à la ruche." },
        { zone: "abdomen", nom: "L'abdomen", texte: "Il abrite le jabot, où elle transporte le nectar, et les glandes qui produisent la cire." },
        { zone: "dard", nom: "Le dard", texte: "Il est barbelé et reste planté dans notre peau : l'abeille meurt après nous avoir piqués." },
      ],
    },
    {
      forme: "reine", nom: "La reine",
      texte: "18 à 20 mm. En général une seule par ruche. Elle peut vivre plusieurs années, contre quelques semaines pour une ouvrière d'été.",
      parties: [
        { zone: "abdomen", nom: "L'abdomen", texte: "Long et effilé, il contient les ovaires. En pleine saison, elle peut pondre jusqu'à 2 000 œufs par jour." },
        { zone: "tete", nom: "La tête", texte: "Ses glandes produisent une odeur, la phéromone royale, qui maintient la colonie unie." },
        { zone: "thorax", nom: "Le thorax", texte: "L'apiculteur y pose souvent un point de couleur, pour la retrouver et connaître son année de naissance." },
        { zone: "ailes", nom: "Les ailes", texte: "Elles semblent courtes, car son corps est long. Elle ne vole que pour s'accoupler ou pour partir avec un essaim." },
        { zone: "pattes", nom: "Les pattes", texte: "Pas de corbeilles à pollen : la reine ne butine jamais. Ce sont les ouvrières qui la nourrissent." },
        { zone: "dard", nom: "Le dard", texte: "Presque lisse, il peut servir plusieurs fois. Elle le réserve surtout aux reines rivales." },
      ],
    },
    {
      forme: "male", nom: "Le faux-bourdon",
      texte: "15 à 17 mm. C'est le mâle. Son rôle est de féconder une jeune reine. À la fin de l'été, les ouvrières le chassent.",
      parties: [
        { zone: "yeux", nom: "Les yeux", texte: "Énormes, ils se touchent sur le dessus de la tête. Ils l'aident à repérer une reine en plein vol." },
        { zone: "antennes", nom: "Les antennes", texte: "Très sensibles, elles captent de loin l'odeur d'une jeune reine." },
        { zone: "langue", nom: "La langue", texte: "Trop courte pour butiner. Il est nourri par les ouvrières ou se sert dans les réserves." },
        { zone: "ailes", nom: "Les ailes", texte: "Grandes et puissantes, elles couvrent tout son corps au repos. Son vol fait un bourdonnement grave." },
        { zone: "abdomen", nom: "L'abdomen", texte: "Large et arrondi, il ne porte pas de dard : un faux-bourdon ne peut pas piquer." },
      ],
    },
  ],

  // Questions fréquentes (page Miels)
  questions: [
    { titre: "Pourquoi votre miel est-il si blanc ?", texte: "Parce que nos abeilles butinent aussi le colza. Son nectar donne un miel presque blanc, qui cristallise très vite. On le brasse pendant ce temps : les cristaux restent très fins et le miel devient lisse et facile à tartiner." },
    { titre: "Comment le conserver ?", texte: "Dans son pot bien fermé, à température ambiante, à l'abri de la lumière et de l'humidité. Le réfrigérateur n'est pas utile." },
    { titre: "Mon miel a durci, est-il encore bon ?", texte: "Oui, c'est naturel. Pour l'assouplir, posez le pot dans une eau tiède, sans dépasser 40 °C." },
    { titre: "Comment manger un rayon de miel ?", texte: "Coupez-en un morceau et croquez dedans. La cire se mâche, puis se retire de la bouche ; en avaler un peu est sans danger." },
    { titre: "Les bébés peuvent-ils en manger ?", texte: "Non, jamais avant l'âge d'un an, à cause du risque de botulisme infantile. Cela vaut pour tous les miels." },
  ],

  // Adresse de l'API des balances, utilisée par admin.html (voir balance/LISEZMOI.md)
  // ex: "https://balance-ruche.TON-COMPTE.workers.dev"
  balances: "",

  // Coordonnées affichées en bas de page (laisse "" pour masquer une ligne)
  contact: {
    texte: "Choisissez vos miels, puis envoyez-nous le message préparé pour vous.",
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
  //  prixPot : prix d'un pot en euros, pour calculer le total (0 = vendu au poids)
  //  lot : true si le miel compte dans l'offre par lot (voir « lot » plus bas)
  // ------------------------------------------------------------
  produits: [
    {
      nom: "Miel crémeux d'été 2026",
      description: "Un miel à la texture onctueuse, qui fond en bouche. Idéal sur une tartine.",
      prix: "7 € le pot de 500 g",
      prixPot: 7,
      lot: true,
      dispo: true,
      image: "pot-ete.webp",
    },
    {
      nom: "Miel crémeux de printemps 2026",
      description: "La première récolte de l'année. Le colza lui donne sa couleur presque blanche.",
      prix: "7 € le pot de 500 g",
      prixPot: 7,
      lot: true,
      dispo: true,
      image: "miel-cremeux.webp",
    },
    {
      nom: "Rayons de miel d'été 2026",
      description: "Le miel dans sa cire, tel qu'il sort de la ruche.",
      prix: "Prix au kg indiqué sur l'étiquette",
      prixPot: 0,
      lot: false,
      dispo: true,
      image: "rayon.webp",
    },
  ],

  // Promotion affichée au-dessus des miels (laisse "" pour la masquer)
  promo: "3 pots de miel crémeux = 20 €",
  // La même offre en chiffres, pour le calcul du total (nombre: 0 pour l'arrêter)
  lot: { nombre: 3, prix: 20 },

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
      titre: "Le miel d'été 2026 est là !",
      texte: "La récolte d'été est prête, en version crémeuse. Il n'y a plus qu'à sortir les tartines.",
      image: "miel-cremeux.webp",
      video: "",
    },
    {
      date: "2026-06-21",
      titre: "Les pots ont mis leur étiquette",
      texte: "Dernière étape terminée, et les pots sont prêts à partir ! Le prix ne change pas : 7 € les 500 g. Pour réserver, un message privé sur Facebook suffit.",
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
      titre: "Tous ensemble face au frelon asiatique",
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
  //  LE MATÉRIEL DE L'APICULTEUR (page À propos)
  //  dessin : enfumoir, levecadres, voile, fourchette, extracteur ou maturateur
  // ------------------------------------------------------------
  materiel: [
    { dessin: "voile", nom: "Le voile", texte: "Il protège le visage et le cou. Les abeilles visent souvent les zones sombres, comme les yeux." },
    { dessin: "enfumoir", nom: "L'enfumoir", texte: "Un peu de fumée froide masque les odeurs d'alerte. Les abeilles restent plus calmes pendant la visite." },
    { dessin: "levecadres", nom: "Le lève-cadres", texte: "Les abeilles collent tout avec la propolis. Ce levier sert à décoller les cadres sans les casser." },
    { dessin: "fourchette", nom: "La fourchette à désoperculer", texte: "Avant l'extraction, ses fines dents soulèvent les opercules, les petits bouchons de cire qui ferment les alvéoles. Le miel peut alors sortir." },
    { dessin: "extracteur", nom: "L'extracteur", texte: "Les cadres tournent dans la cuve et la force centrifuge fait sortir le miel. La cire reste intacte et resservira." },
    { dessin: "maturateur", nom: "Le maturateur", texte: "Une grande cuve où le miel se repose. Les bulles et les restes de cire remontent avant la mise en pot." },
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
    {
      titre: "Comment les abeilles font-elles le miel ?",
      paragraphes: [
        "Tout commence par le nectar, un liquide sucré que la butineuse aspire au fond des fleurs. De retour à la ruche, elle le transmet à d'autres ouvrières, qui se le passent de bouche en bouche et le transforment avec leurs enzymes.",
        "Le nectar contient beaucoup d'eau. Les abeilles le déposent dans les alvéoles et battent des ailes pour le sécher. Quand il ne reste qu'environ 18 % d'eau, c'est du miel : elles ferment l'alvéole avec un bouchon de cire.",
      ],
    },
    {
      titre: "Comment les abeilles se parlent-elles ?",
      paragraphes: [
        "Elles dansent ! Quand une butineuse trouve de belles fleurs, elle rentre et frétille en dessinant un huit sur le rayon. L'angle de sa danse indique la direction par rapport au soleil, et sa durée donne la distance.",
        "Elles communiquent aussi par les odeurs. La reine, le couvain ou une abeille qui donne l'alerte ont chacun leur parfum.",
      ],
    },
    {
      titre: "Que produit la ruche, à part le miel ?",
      paragraphes: [
        "La cire, fabriquée par les ouvrières pour bâtir les alvéoles. Le pollen, qui nourrit les jeunes. La propolis, une résine récoltée sur les bourgeons, qui bouche les fentes et assainit la ruche.",
        "Et la gelée royale : toutes les larves en reçoivent les premiers jours, mais seules les futures reines en mangent toute leur vie.",
      ],
    },
    {
      titre: "Quels dangers menacent les abeilles ?",
      paragraphes: [
        "Le varroa, un petit parasite qui affaiblit les colonies. Le frelon asiatique, qui chasse les butineuses devant la ruche. Les pesticides et le manque de fleurs les fragilisent aussi.",
        "C'est pour cela que le piégeage de printemps compte : une reine de frelon capturée tôt, c'est un nid de moins en été.",
      ],
    },
    {
      titre: "Comment les aider chez soi ?",
      paragraphes: [
        "Plantez des fleurs simples qui se relaient au fil des saisons : bourrache, lavande, trèfle, thym. Laissez fleurir un coin de pelouse, et gardez le lierre : c'est un des derniers repas de l'automne.",
        "Évitez les insecticides, et laissez une coupelle d'eau avec quelques cailloux pour qu'elles se posent. Si un essaim s'installe chez vous, ne le traitez pas : appelez un apiculteur.",
      ],
    },
  ],
};
