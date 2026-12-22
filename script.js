// Construit les pages à partir de contenu.js — pas besoin de modifier ce fichier.
(function () {
  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, txt) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt !== undefined) e.textContent = txt;
    return e;
  };
  const page = document.body.dataset.page;
  // Titre d'une fiche : h3 sous un h2 (accueil), h2 directement sous le h1 (autres pages)
  const titreFiche = (txt) => el(page === "accueil" ? "h3" : "h2", "t3", txt);

  // En-tête et pied de page (communs à toutes les pages)
  const pages = [
    ["accueil", "index.html", "Accueil"],
    ["miels", "miels.html", "Miels"],
    ["actualites", "actualites.html", "Actus"],
    ["apropos", "apropos.html", "À propos"],
    ["contact", "contact.html", "Réserver"],
  ];
  const nav = pages.map(([id, href, label]) =>
    `<a href="${href}"${id === page ? ' class="actif" aria-current="page"' : ""}>${label}</a>`).join("");
  $("entete").innerHTML =
    `<div class="wrap topbar-in"><a href="index.html" class="brand"><img src="images/logo.svg" alt="" width="44" height="44"><span></span></a><nav aria-label="Pages">${nav}</nav><a class="fb-rond" data-facebook aria-label="Notre page Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 21v-8h2.8l.5-3.3H14V7.6c0-1 .4-1.7 1.8-1.7h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H8V13h2.8v8z"/></svg></a></div>`;
  $("entete").querySelector(".brand span").textContent = SITE.nom;
  const pied = el("div", "wrap pied-in");
  const lien = (txt, href, dehors) => {
    const a = el("a", "", txt);
    a.href = href;
    if (dehors) { a.target = "_blank"; a.rel = "noopener"; }
    return a;
  };
  const colonne = (titre, contenu) => {
    const c = el("div"), ul = el("ul");
    c.appendChild(el("p", "pied-titre", titre));
    contenu.forEach((x) => { const li = el("li"); li.append(x); ul.appendChild(li); });
    c.appendChild(ul);
    pied.appendChild(c);
  };
  const C = SITE.contact;
  colonne(SITE.nom, [SITE.mentions.responsable + ", apiculteur amateur", C.lieu].filter(Boolean));
  colonne("Le site", pages.slice(1).map(([, href, label]) => lien(label, href)));
  colonne("Contact", [
    C.telephone && lien(C.telephone, "tel:" + C.telephone.replace(/\s/g, "")),
    C.email && lien(C.email, "mailto:" + C.email),
    C.facebook && lien("Facebook", C.facebook, true),
    lien("Mentions légales", "mentions-legales.html"),
  ].filter(Boolean));
  pied.appendChild(el("p", "copyright", "© " + new Date().getFullYear() + " " + SITE.nom));
  $("pied").appendChild(pied);
  document.title = document.title.replace("Miel de la Charmille", SITE.nom);

  // Accueil
  if ($("hero-titre")) {
    $("hero-titre").textContent = SITE.accueil.titre;
    $("hero-texte").textContent = SITE.accueil.texte;
    if (SITE.accueil.image) { $("hero-image").src = "images/" + SITE.accueil.image; }
    else $("hero-image").remove();
  }

  // Liens vers la page Facebook (adresse dans contenu.js, « contact »)
  document.querySelectorAll("[data-facebook]").forEach((a) => {
    if (!SITE.contact.facebook) return a.remove();
    a.href = SITE.contact.facebook; a.target = "_blank"; a.rel = "noopener";
  });

  // Repères et étapes
  if ($("reperes")) SITE.reperes.forEach((x) => {
    const d = el("div");
    d.appendChild(el("dt", "", x.titre)); d.appendChild(el("dd", "", x.texte));
    $("reperes").appendChild(d);
  });
  if ($("etapes")) SITE.etapes.forEach((x) => {
    const li = el("li");
    const img = el("img"); img.src = "images/" + x.image; img.alt = ""; img.loading = "lazy";
    li.appendChild(img); li.appendChild(el("h3", "", x.titre)); li.appendChild(el("p", "", x.texte));
    $("etapes").appendChild(li);
  });

  // Animations liées au défilement (tout est affiché d'emblée si l'appareil demande moins d'animations)
  const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Appelle dessiner(p), p de 0 à 1, pendant que « e » traverse l'écran
  const suivre = (e, repere, marge, dessiner) => {
    let attente = false;
    const calculer = () => {
      attente = false;
      const b = e.getBoundingClientRect();
      dessiner(calme ? 1 : Math.min(1, Math.max(0, (innerHeight * repere - b.top) / (b.height - innerHeight * marge))));
    };
    const demander = () => { if (!attente) { attente = true; requestAnimationFrame(calculer); } };
    addEventListener("scroll", demander, { passive: true });
    addEventListener("resize", demander);
    addEventListener("load", calculer);
    calculer();
  };

  // Le pot qui se remplit pendant qu'on fait défiler les étapes (0 à 500 g)
  if ($("pot")) suivre($("etapes"), 0.6, 0.25, (p) => {
    $("pot").style.setProperty("--plein", p);
    $("poids").textContent = Math.round(p * 500);
  });

  // Produits
  if ($("liste-produits")) {
    SITE.produits.forEach((p) => {
      const c = el("article", "card");
      if (p.image) {
        const img = el("img");
        img.src = "images/" + p.image; img.alt = p.nom; img.loading = "lazy";
        c.appendChild(img);
      }
      const b = el("div", "card-body");
      b.appendChild(titreFiche(p.nom));
      b.appendChild(el("p", "", p.description));
      const foot = el("div", "card-foot");
      foot.appendChild(el("strong", "", p.prix));
      foot.appendChild(el("span", "tag " + (p.dispo ? "ok" : "off"), p.dispo ? "Disponible" : "Épuisé"));
      b.appendChild(foot);
      if (p.dispo) {
        const r = lien("Réserver", "contact.html?miel=" + encodeURIComponent(p.nom));
        r.className = "btn"; r.setAttribute("aria-label", "Réserver : " + p.nom);
        b.appendChild(r);
      }
      c.appendChild(b);
      $("liste-produits").appendChild(c);
    });
  }

  if ($("promo")) {
    if (SITE.promo) {
      $("promo").appendChild(el("span", "", SITE.promo));
      // Autant de petits pots que le nombre au début de la promo (« 3 pots... »), remplis l'un après l'autre
      const n = Math.min(5, parseInt(SITE.promo, 10) || 0);
      const pots = el("span", "petits-pots");
      pots.setAttribute("aria-hidden", "true");
      for (let i = 0; i < n; i++) {
        const pot = el("span", "pot");
        pot.style.setProperty("--rang", i);
        pot.appendChild(el("i"));
        pots.appendChild(pot);
      }
      if (n) $("promo").appendChild(pots);
    } else $("promo").remove();
  }

  // Paiement
  if ($("moyens") && SITE.paiement) {
    const P = SITE.paiement;
    const moyen = (titre, etapes, bouton, href) => {
      const c = el("article", "moyen");
      c.appendChild(el("h3", "", titre));
      const ol = el("ol");
      etapes.forEach((t) => ol.appendChild(el("li", "", t)));
      c.appendChild(ol);
      if (bouton) {
        const a = el("a", "btn", bouton);
        a.href = href; a.target = "_blank"; a.rel = "noopener";
        c.appendChild(a);
      }
      $("moyens").appendChild(c);
    };
    if (P.paypal) moyen("PayPal", ["Touchez le bouton ci-dessous.", "Saisissez le montant de votre achat.", "Vérifiez le bénéficiaire et confirmez."], "Payer avec PayPal", P.paypal);
    if (P.wero) moyen("Wero", ["Ouvrez Wero ou votre appli bancaire compatible.", "Saisissez le montant et le " + P.wero + ".", "Vérifiez le bénéficiaire et confirmez."]);
    else moyen("Wero", ["Demandez-nous le numéro Wero en message privé.", "Ouvrez Wero ou votre appli bancaire compatible.", "Saisissez le montant, vérifiez le bénéficiaire et confirmez."], "Demander le numéro", SITE.contact.facebook);
    $("paiement-autre").textContent = P.autre || "";
  }

  // Vidéo : fichier local ou YouTube
  function video(src) {
    const yt = src.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([\w-]{11})/);
    if (yt) {
      const f = el("iframe", "media");
      f.src = "https://www.youtube-nocookie.com/embed/" + yt[1];
      f.allowFullscreen = true; f.loading = "lazy"; f.title = "Vidéo";
      f.allow = "accelerometer; encrypted-media; picture-in-picture";
      return f;
    }
    const v = el("video", "media");
    v.src = src.startsWith("http") ? src : "videos/" + src;
    v.controls = true; v.preload = "metadata"; v.playsInline = true;
    return v;
  }

  // Actualités
  if ($("liste-actus")) {
    const max = parseInt($("liste-actus").dataset.max || "0", 10);
    const liste = max ? SITE.actualites.slice(0, max) : SITE.actualites;
    const fmt = (d) => new Date(d + "T12:00:00").toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
    liste.forEach((a) => {
      const row = el("article", "actu");
      row.appendChild(el("p", "date", a.date ? fmt(a.date) : ""));
      const txt = el("div");
      txt.appendChild(titreFiche(a.titre));
      txt.appendChild(el("p", "", a.texte));
      row.appendChild(txt);
      if (a.video) row.appendChild(video(a.video));
      else if (a.image) {
        const img = el("img", "media");
        img.src = "images/" + a.image; img.alt = a.titre; img.loading = "lazy";
        row.appendChild(img);
      } else row.classList.add("solo");
      $("liste-actus").appendChild(row);
    });
    if (!liste.length) {
      if ($("bloc-actus")) $("bloc-actus").hidden = true;
      else $("liste-actus").appendChild(el("p", "vide", "Aucune actualité pour le moment."));
    }
  }

  // À propos
  if ($("apropos-texte")) {
    if (SITE.apropos.image) $("apropos-image").src = "images/" + SITE.apropos.image;
    else $("apropos-image").remove();
    $("apropos-titre").textContent = SITE.apropos.titre;
    SITE.apropos.paragraphes.forEach((t) => $("apropos-texte").appendChild(el("p", "", t)));
  }
  if ($("chiffres")) SITE.chiffres.forEach((x) => {
    const d = el("div");
    d.appendChild(el("dt", "", x.titre)); d.appendChild(el("dd", "", x.texte));
    $("chiffres").appendChild(d);
  });
  if ($("valeurs")) {
    SITE.valeurs.forEach((v) => {
      const c = el("div", "value");
      c.appendChild(el("h3", "", v.titre));
      c.appendChild(el("p", "", v.texte));
      $("valeurs").appendChild(c);
    });
  }

  // Apiculture (repliable)
  if ($("liste-apiculture")) {
    SITE.apiculture.forEach((s, i) => {
      const d = el("details");
      if (i === 0) d.open = true;
      d.appendChild(el("summary", "", s.titre));
      s.paragraphes.forEach((t) => d.appendChild(el("p", "", t)));
      $("liste-apiculture").appendChild(d);
    });
  }

  // Contact
  if ($("contact-liste")) {
    $("contact-texte").textContent = C.texte;
    const add = (label, text, href) => {
      const li = el("li");
      const n = href ? el("a", "", label + text) : el("span", "", label + text);
      if (href) n.href = href;
      li.appendChild(n);
      $("contact-liste").appendChild(li);
    };
    if (C.telephone) add("Tél. : ", C.telephone, "tel:" + C.telephone.replace(/\s/g, ""));
    if (C.email) add("Email : ", C.email, "mailto:" + C.email);
    if (C.lieu) add("Ruchers : ", C.lieu);
  }

  // Réserver : étapes et message prêt à copier (rien n'est envoyé par le site)
  if ($("commande")) SITE.commande.forEach((x) => {
    const li = el("li"), d = el("div");
    d.appendChild(el("h3", "", x.titre)); d.appendChild(el("p", "", x.texte));
    li.appendChild(d); $("commande").appendChild(li);
  });
  // Le filet de miel qui relie les étapes de la réservation
  if ($("commande")) suivre($("commande"), 0.75, 0, (p) => $("commande").style.setProperty("--fil", p));
  if ($("message")) {
    const choix = new URLSearchParams(location.search).get("miel");
    const miel = SITE.produits.find((p) => p.nom === choix && p.dispo);
    $("message").textContent = "Bonjour, je souhaite réserver du miel.\nMiel : " + (miel ? miel.nom : "") + "\nQuantité : ";
    $("copier").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText($("message").textContent);
        $("copie-etat").textContent = "Message copié. Collez-le dans la conversation Facebook.";
      } catch (e) {
        getSelection().selectAllChildren($("message"));
        $("copie-etat").textContent = "Le message est sélectionné : copiez-le.";
      }
    });
  }

  // Les alvéoles qui se remplissent (page À propos)
  if ($("alveoles")) {
    const cases = [];
    for (let l = 0; l < 3; l++) for (let c = 0; c < 6 - (l % 2); c++) {
      const x = 22 + c * 38 + (l % 2) * 19, y = 22 + l * 33;
      cases.push(`<path d="M${x} ${y - 19}l16.500 9.500v19l-16.500 9.500l-16.500-9.500v-19z"/>`);
    }
    $("alveoles").innerHTML = `<svg viewBox="0 0 234 110">${cases.join("")}</svg>`;
    const alveoles = [...$("alveoles").querySelectorAll("path")];
    // Ordre de remplissage irrégulier, comme dans un vrai cadre
    const rang = alveoles.map((_, i) => (i * 7) % alveoles.length);
    suivre($("alveoles"), 0.95, -0.4, (p) => alveoles.forEach((a, i) => a.classList.toggle("pleine", p * alveoles.length > rang[i])));
  }

  // Mentions légales (lignes vides masquées)
  if ($("mentions-editeur")) {
    const M = SITE.mentions;
    const ligne = (label, texte, href) => {
      if (!texte) return;
      const p = el("p", "", label);
      const v = el(href ? "a" : "span", "", texte);
      if (href) v.href = href;
      p.appendChild(v);
      $("mentions-editeur").appendChild(p);
    };
    ligne("Nom : ", M.responsable);
    ligne("Adresse : ", M.adresse);
    ligne("Téléphone : ", M.telephone, "tel:" + M.telephone.replace(/\s/g, ""));
    ligne("Email : ", M.email, "mailto:" + M.email);
    ligne("SIRET : ", M.siret);
  }

  // Apparition douce des blocs situés sous l'écran
  if (!calme && "IntersectionObserver" in window) {
    const vus = new IntersectionObserver((entrees) => entrees.forEach((x) => {
      if (x.isIntersecting) { x.target.classList.remove("cache"); vus.unobserve(x.target); }
    }), { rootMargin: "0px 0px -6% 0px" });
    document.querySelectorAll(".card, .etapes li, .actu, .value, .chiffres div, .moyens .moyen").forEach((e) => {
      if (e.getBoundingClientRect().top < innerHeight) return;
      e.classList.add("apparait", "cache");
      vus.observe(e);
    });
  }

})();
