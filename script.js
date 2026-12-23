// Construit les pages à partir de contenu.js — pas besoin de modifier ce fichier.
(function () {
  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, txt) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    // Espace insécable avant la ponctuation double, pour ne jamais l'isoler en début de ligne
    if (txt !== undefined) e.textContent = String(txt).replace(/ ([?!:;€])/g, "\u00a0$1");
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
    liste.forEach((a, i) => {
      const row = el("article", "actu");
      const txt = el("div", "actu-txt");
      if (a.date) txt.appendChild(el("p", "date", fmt(a.date)));
      txt.appendChild(titreFiche(a.titre));
      txt.appendChild(el("p", "", a.texte));
      row.appendChild(txt);
      if (a.video) row.appendChild(video(a.video));
      else if (a.image) {
        const img = el("img", "media");
        img.src = "images/" + a.image; img.alt = a.titre; img.loading = "lazy";
        row.appendChild(img);
      } else {
        // Sans photo : une abeille dessinée (claire sur la carte brune)
        row.classList.add("solo");
        const abeille = el("img", "actu-abeille");
        abeille.src = i % 5 === 4 ? "images/logo-clair.svg" : "images/logo.svg"; abeille.alt = "";
        row.appendChild(abeille);
      }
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
  // Composer sa réservation : quantités, total et message. Rien n'est envoyé par le site.
  if ($("choix")) {
    const dispo = SITE.produits.filter((p) => p.dispo);
    const quantites = dispo.map(() => 0);
    const demande = dispo.findIndex((p) => p.nom === new URLSearchParams(location.search).get("miel"));
    if (demande >= 0) quantites[demande] = 1;
    const euros = (v) => v.toLocaleString("fr-FR", { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 }) + " €";
    const lot = SITE.lot && SITE.lot.nombre > 0 ? SITE.lot : null;
    const lignes = dispo.map((p, i) => {
      const l = el("div", "ligne");
      if (p.image) { const img = el("img"); img.src = "images/" + p.image; img.alt = ""; l.appendChild(img); }
      const d = el("div");
      d.appendChild(el("h3", "", p.nom)); d.appendChild(el("p", "", p.prix));
      l.appendChild(d);
      const pas = el("div", "pas"), nb = el("output", "", "0");
      const bouton = (signe, nom, delta) => {
        const b = el("button", signe);
        b.type = "button"; b.setAttribute("aria-label", nom + " : " + p.nom);
        b.addEventListener("click", () => { quantites[i] = Math.min(99, Math.max(0, quantites[i] + delta)); afficher(); });
        return b;
      };
      const moins = bouton("moins", "Retirer un", -1), plus = bouton("plus", "Ajouter un", 1);
      pas.append(moins, nb, plus);
      l.appendChild(pas);
      $("choix").appendChild(l);
      return { l, nb, moins };
    });
    const afficher = () => {
      let total = 0, pots = 0, enLot = 0, auPoids = false, sansLot = 0;
      const texte = [];
      dispo.forEach((p, i) => {
        const q = quantites[i];
        lignes[i].nb.textContent = q;
        lignes[i].moins.disabled = !q;
        lignes[i].l.classList.toggle("choisi", q > 0);
        if (!q) return;
        texte.push("- " + q + " × " + p.nom);
        if (!p.prixPot) { auPoids = true; return; }
        pots += q; sansLot += q * p.prixPot;
        if (lot && p.lot) enLot += q; else total += q * p.prixPot;
      });
      if (lot) {
        // Les lots remplacent les pots les plus chers ; le reste est compté à l'unité
        const prix = [];
        dispo.forEach((p, i) => { if (p.prixPot && p.lot) for (let k = 0; k < quantites[i]; k++) prix.push(p.prixPot); });
        prix.sort((x, y) => y - x);
        const lots = Math.floor(enLot / lot.nombre);
        total += lots * lot.prix + prix.slice(lots * lot.nombre).reduce((s, x) => s + x, 0);
      }
      const vide = !texte.length;
      $("message").textContent = vide
        ? "Bonjour, je souhaite réserver du miel."
        : "Bonjour, je souhaite réserver :\n" + texte.join("\n") + (pots ? "\nTotal estimé : " + euros(total) + (auPoids ? " + rayons au poids" : "") : "") + "\nMerci !";
      $("total").textContent = !pots && auPoids ? "Au poids" : euros(total);
      $("total").parentNode.hidden = vide;
      const notes = vide ? ["Ajoutez un miel pour compléter le message."] : [];
      if (sansLot > total) notes.push("Offre appliquée : " + euros(sansLot - total) + " de moins.");
      else if (lot && enLot && enLot % lot.nombre === lot.nombre - 1) notes.push("Encore un pot et l'offre s'applique : " + SITE.promo + ".");
      if (auPoids) notes.push("Les rayons sont vendus au poids : leur prix s'ajoute.");
      $("total-note").textContent = notes.join(" ");
      $("copie-etat").textContent = "";
      liensDirects();
    };
    // Dès qu'un téléphone ou un email est rempli dans contenu.js, le message peut partir directement
    const liensDirects = () => {
      const corps = encodeURIComponent($("message").textContent);
      $("autres-envois").replaceChildren(...[
        C.telephone && ["Envoyer par SMS", "sms:" + C.telephone.replace(/\s/g, "") + "?&body=" + corps],
        C.email && ["Envoyer par email", "mailto:" + C.email + "?subject=" + encodeURIComponent("Réservation de miel") + "&body=" + corps],
      ].filter(Boolean).map(([txt, href]) => { const a = lien(txt, href); a.className = "btn second"; return a; }));
    };
    // Copie immédiate, pour marcher même quand Facebook s'ouvre dans la foulée
    const copier = () => {
      const zone = el("textarea");
      zone.value = $("message").textContent;
      zone.style.cssText = "position:fixed;top:0;opacity:0"; zone.readOnly = true;
      document.body.appendChild(zone); zone.select();
      let ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { /* géré ci-dessous */ }
      zone.remove();
      if (!ok) getSelection().selectAllChildren($("message"));
      $("copie-etat").textContent = ok ? "Message copié. Collez-le dans la conversation Facebook." : "Le message est sélectionné : copiez-le.";
    };
    $("copier").addEventListener("click", () => { copier(); $("copier").focus({ preventScroll: true }); });
    $("envoyer").addEventListener("click", copier);
    afficher();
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

  // L'année au rucher : la courbe de la colonie et le texte du mois
  if ($("mois")) {
    const A = SITE.annee, L = 600, H = 200, max = Math.max(...A.map((m) => m.abeilles));
    const px = (i) => i * L / (A.length - 1), py = (v) => H - 6 - v / max * (H - 44);
    // Courbe lisse passant par chaque mois, sans jamais dépasser les valeurs
    const Y = A.map((m) => py(m.abeilles)), pas = px(1);
    const pente = Y.map((_, i) => {
      const g = Y[i] - Y[i - 1], d = Y[i + 1] - Y[i];
      return g * d > 0 ? 2 * g * d / (g + d) : 0;
    });
    let trace = `M0 ${Y[0]}`;
    for (let i = 1; i < Y.length; i++) trace += ` C${px(i - 1) + pas / 3} ${Y[i - 1] + pente[i - 1] / 3} ${px(i) - pas / 3} ${Y[i] - pente[i] / 3} ${px(i)} ${Y[i]}`;
    $("courbe").innerHTML = `<svg viewBox="0 0 ${L} ${H}" preserveAspectRatio="none"><defs><clipPath id="passe"><rect id="passe-r" width="${L}" height="${H}"/></clipPath></defs>
      <path class="fond" d="${trace} V${H} H0Z"/><path class="miel" d="${trace} V${H} H0Z" clip-path="url(#passe)"/></svg><img id="abeille" src="images/logo-clair.svg" alt="">`;
    A.forEach((m) => $("annee-axe").appendChild(el("span", "", m.mois[0])));
    const actuel = new Date().getMonth();
    const montrer = (i) => {
      const m = A[i];
      $("mois-nom").textContent = m.mois;
      $("mois-actuel").hidden = i !== actuel;
      $("mois-titre").textContent = m.titre;
      $("mois-detail").textContent = m.texte;
      $("mois-abeilles").textContent = m.abeilles.toLocaleString("fr-FR");
      $("mois").setAttribute("aria-valuetext", m.mois);
      $("passe-r").style.transform = `scaleX(${i / (A.length - 1)})`;
      $("abeille").style.left = i / (A.length - 1) * 100 + "%";
      $("abeille").style.top = py(m.abeilles) / H * 100 + "%";
      [...$("annee-axe").children].forEach((s, k) => s.classList.toggle("actif", k === i));
    };
    $("mois").value = actuel;
    $("mois").addEventListener("input", () => montrer(+$("mois").value));
    montrer(actuel);
  }

  // Schéma à explorer : une liste de boutons et un dessin dont les zones [data-i] se répondent
  const explorer = (liste, dessin) => {
    let parties = {};
    const ouvrir = (id) => {
      Object.entries(parties).forEach(([k, q]) => {
        q.b.setAttribute("aria-expanded", k === id); q.p.hidden = k !== id; q.d.classList.toggle("ouverte", k === id);
      });
      dessin.querySelectorAll("[data-i]").forEach((g) => {
        g.classList.toggle("choisie", g.dataset.i === id); g.classList.toggle("muette", !parties[g.dataset.i]);
      });
    };
    dessin.addEventListener("click", (e) => {
      const g = e.target.closest("[data-i]");
      if (!g || !parties[g.dataset.i]) return;
      ouvrir(g.dataset.i);
      // Sur téléphone, le texte est sous le dessin : on l'amène à l'écran
      parties[g.dataset.i].d.scrollIntoView({ block: "nearest", behavior: calme ? "auto" : "smooth" });
    });
    // entrees : [identifiant, nom, texte] ; choisie : identifiant ouvert au départ
    return (entrees, choisie) => {
      parties = {}; liste.replaceChildren();
      entrees.forEach(([id, nom, texte]) => {
        const d = el("div", "partie"), b = el("button", "", nom), p = el("p", "", texte);
        b.type = "button"; p.id = liste.id + "-" + id; b.setAttribute("aria-controls", p.id);
        b.addEventListener("click", () => ouvrir(id));
        d.append(b, p); liste.appendChild(d);
        parties[id] = { d, b, p };
      });
      ouvrir(choisie);
    };
  };

  // La ruche à explorer : chaque partie est un bouton, le dessin suit
  if ($("ruche-dessin")) {
    // [hauteur, débord, classe] de haut en bas
    const formes = [[30, 12, "toit"], [10, 0, "plateau"], [62, 0, "hausse"], [7, 0, "grille"], [104, 0, "corps"], [20, 8, "plancher"]];
    const X = 60, W = 250, PX = 62, PY = 34, ecart = 34;
    let y = 60;
    const dessins = formes.map(([h, d, c]) => {
      const x = X - d, w = W + 2 * d, g = [];
      g.push(`<path class="dessus" d="M${x} ${y}l${PX} ${-PY}h${w}l${-PX} ${PY}z"/>`);
      if (c === "hausse" || c === "corps") for (let k = 1; k < 9; k++) g.push(`<path class="cadre" d="M${x + 6 + k * (w - 12) / 9} ${y - 4}l${PX - 14} ${-PY + 8}"/>`);
      if (c === "grille") for (let k = 1; k < 16; k++) g.push(`<path class="cadre" d="M${x + k * w / 16} ${y - 2}l${PX - 6} ${-PY + 4}"/>`);
      g.push(`<path class="cote" d="M${x + w} ${y}l${PX} ${-PY}v${h}l${-PX} ${PY}z"/><path class="face" d="M${x} ${y}h${w}v${h}h${-w}z"/>`);
      if (c === "hausse" || c === "corps") g.push(`<rect class="poignee" x="${x + w / 2 - 28}" y="${y + h / 2 - 5}" width="56" height="10" rx="5"/>`);
      if (c === "plancher") g.push(`<rect class="entree" x="${x + w / 2 - 60}" y="${y + 4}" width="120" height="8" rx="4"/>`);
      y += h + ecart;
      return g.join("");
    });
    // Le bas est dessiné d'abord : chaque partie se pose sur la suivante
    $("ruche-dessin").innerHTML = `<svg viewBox="30 10 372 ${y - 10}">${dessins.map((d, i) => `<g data-i="${i}" class="${formes[i][2]}">${d}</g>`).reverse().join("")}</svg>`;
    const groupes = [...$("ruche-dessin").querySelectorAll("g")];
    const n = formes.length;
    explorer($("ruche-choix"), $("ruche-dessin"))(SITE.ruche.slice(0, n).map((r, i) => [String(i), r.nom, r.texte]), "2");
    // Fermée au départ, la ruche s'ouvre pendant le défilement
    suivre($("ruche-dessin"), 0.95, 0.15, (p) => groupes.forEach((g) => {
      g.style.transform = `translateY(${(1 - Math.min(1, p * 1.3)) * ((n - 1) / 2 - g.dataset.i) * ecart}px)`;
    }));
  }

  // L'abeille à explorer : un seul dessin, réglé par quelques mesures, qui passe d'une forme à l'autre
  if ($("abeille-dessin")) {
    // k échelle, t thorax, ox/ol/oh yeux, lg langue, W/L/f abdomen, A/H ailes, p pollen, d dard, m marque
    const mesures = {
      ouvriere: { k: 0.9, t: 46, ox: 27, ol: 11, oh: 21, lg: 38, W: 50, L: 165, f: 0.62, A: 138, H: 96, p: 1, d: 1, m: 0 },
      reine: { k: 1, t: 48, ox: 27, ol: 10, oh: 19, lg: 0, W: 47, L: 250, f: 0.62, A: 130, H: 88, p: 0, d: 1, m: 1 },
      male: { k: 1, t: 57, ox: 16, ol: 18, oh: 26, lg: 14, W: 64, L: 172, f: 0.95, A: 162, H: 114, p: 0, d: 0, m: 0 },
    };
    const C0 = 200, haut = 232;
    const ovale = (x, y, a, b) => `M${x - a} ${y}a${a} ${b} 0 1 0 ${2 * a} 0a${a} ${b} 0 1 0 ${-2 * a} 0z`;
    // Trace la même forme des deux côtés du corps
    const deux = (f) => f(-1) + f(1);
    const tracer = (q) => {
      const { W, L, f, A, H } = q, bas = haut + L;
      const ventre = `M${C0} ${haut - 6}C${C0 + W * 0.9} ${haut - 6} ${C0 + W * 1.2} ${haut + L * 0.42} ${C0 + W * f} ${haut + L * 0.78}Q${C0 + W * f * 0.5} ${bas} ${C0} ${bas}Q${C0 - W * f * 0.5} ${bas} ${C0 - W * f} ${haut + L * 0.78}C${C0 - W * 1.2} ${haut + L * 0.42} ${C0 - W * 0.9} ${haut - 6} ${C0} ${haut - 6}z`;
      const pattes = deux((s) => `M${C0 + s * 28} 166L${C0 + s * 74} 136L${C0 + s * 88} 96M${C0 + s * 40} 202L${C0 + s * 100} 268L${C0 + s * 122} 322M${C0 + s * 32} 218L${C0 + s * 80} 304L${C0 + s * 92} 372L${C0 + s * 80} 410`);
      const antennes = deux((s) => `M${C0 + s * 9} 98L${C0 + s * 24} 74Q${C0 + s * 36} 58 ${C0 + s * 56} 54`);
      return {
        pattes, pattes2: pattes,
        pollen: deux((s) => ovale(C0 + s * 90, 340, 13 * q.p, 24 * q.p)),
        dard: `M${C0 - 6} ${bas - 6}L${C0} ${bas - 6 + 28 * q.d}L${C0 + 6} ${bas - 6}z`,
        ventre, passe: ventre,
        rayures: [0.2, 0.39, 0.58, 0.77].map((r) => `M${C0 - W * 1.3} ${haut + L * r}q${W * 1.3} ${L * 0.09} ${W * 2.6} 0v${L * 0.075}q${-W * 1.3} ${L * 0.09} ${-W * 2.6} 0z`).join(""),
        langue: `M${C0 - 5} 100L${C0 - 3} ${98 - q.lg}q3 -5 6 0L${C0 + 5} 100z`,
        antennes, antennes2: antennes,
        tete: ovale(C0, 122, 36, 30),
        yeux: deux((s) => ovale(C0 + s * q.ox, 118, q.ol, q.oh)),
        aile2: deux((s) => { const x = C0 + s * 34, y = 200; return `M${x} ${y}C${x + s * H * 0.5} ${y} ${x + s * H} ${y + H * 0.35} ${x + s * H * 0.86} ${y + H * 0.7}C${x + s * H * 0.7} ${y + H * 0.92} ${x + s * H * 0.2} ${y + H * 0.5} ${x} ${y + 8}z`; }),
        aile1: deux((s) => { const x = C0 + s * 32, y = 176; return `M${x} ${y}C${x + s * A * 0.35} ${y - A * 0.3} ${x + s * A} ${y - A * 0.1} ${x + s * A} ${y + A * 0.24}C${x + s * A * 0.98} ${y + A * 0.5} ${x + s * A * 0.4} ${y + A * 0.32} ${x} ${y + 12}z`; }),
        nervures: deux((s) => { const x = C0 + s * 34, y = 180; return `M${x} ${y}Q${x + s * A * 0.45} ${y - A * 0.08} ${x + s * A * 0.92} ${y + A * 0.14}M${x + s * A * 0.42} ${y - A * 0.02}L${x + s * A * 0.62} ${y + A * 0.3}M${x} ${y + 5}Q${x + s * A * 0.4} ${y + A * 0.12} ${x + s * A * 0.8} ${y + A * 0.34}`; }),
        poils: ovale(C0, 188, q.t + 3, 48),
        thorax: ovale(C0, 188, q.t, 45),
        marque: ovale(C0, 184, 10 * q.m, 10 * q.m),
      };
    };
    // Du dessous vers le dessus : [zone, [classe, tracé]...]
    const couches = [
      ["pattes", ["patte bord", "pattes"], ["patte coeur", "pattes2"], ["pollen", "pollen"]],
      ["dard", ["corps-abeille", "dard"]],
      ["abdomen", ["corps-abeille", "ventre"], ["rayure", "rayures"]],
      ["langue", ["corps-abeille", "langue"]],
      ["antennes", ["antenne bord", "antennes"], ["antenne coeur", "antennes2"]],
      ["tete", ["corps-abeille", "tete"]],
      ["yeux", ["oeil", "yeux"]],
      ["ailes", ["aile", "aile2"], ["aile", "aile1"], ["nervure", "nervures"]],
      ["thorax", ["poils", "poils"], ["corps-abeille", "thorax"], ["marque", "marque"]],
    ];
    const boite = $("abeille-dessin");
    boite.innerHTML = `<svg viewBox="-5 35 410 480"><defs><clipPath id="ventre"><path data-t="passe"/></clipPath></defs><g id="corps-entier">${couches.map(([zone, ...traces]) =>
      `<g data-i="${zone}">${traces.map(([c, t]) => `<path class="${c}" data-t="${t}"${t === "rayures" ? ' clip-path="url(#ventre)"' : ""}/>`).join("")}</g>`).join("")}</g></svg>`;
    const chemins = [...boite.querySelectorAll("[data-t]")];
    let q = null, tour = 0;
    const poser = (m) => {
      q = m;
      const traces = tracer(m);
      chemins.forEach((c) => c.setAttribute("d", traces[c.dataset.t]));
      $("corps-entier").setAttribute("transform", `translate(${200 * (1 - m.k)} ${270 * (1 - m.k)}) scale(${m.k})`);
    };
    const transformer = (but) => {
      const de = q, debut = performance.now(), ce = ++tour;
      if (!de || calme) return poser(but);
      const image = (t) => {
        if (ce !== tour) return;
        const p = Math.min(1, Math.max(0, (t - debut) / 650)), e = p * p * (3 - 2 * p), m = {};
        for (const c in but) m[c] = de[c] + (but[c] - de[c]) * e;
        poser(m);
        if (p < 1) requestAnimationFrame(image);
      };
      requestAnimationFrame(image);
    };
    const remplir = explorer($("abeille-choix"), boite);
    const montrer = (a) => {
      $("espece-intro").textContent = a.texte;
      transformer(mesures[a.forme]);
      remplir(a.parties.map((x) => [x.zone, x.nom, x.texte]), a.parties[0].zone);
    };
    SITE.abeilles.forEach((a, i) => {
      const l = el("label"), r = el("input");
      r.type = "radio"; r.name = "espece"; r.checked = i === 0;
      r.addEventListener("change", () => montrer(a));
      l.append(r, el("span", "", a.nom));
      $("especes").appendChild(l);
    });
    montrer(SITE.abeilles[0]);
  }

  // Le matériel de l'apiculteur (o : partie ocre, n : partie foncée, l : simple trait)
  if ($("materiel")) {
    const dessins = {
      voile: '<path d="M34 118Q38 96 60 94H120Q142 96 146 118z"/><path class="n" fill-opacity=".14" d="M52 42H128L122 98Q90 108 58 98z"/><path class="l" d="M71 45L75 101M90 46V104M109 45L105 101M54 62H126M57 80H124"/><ellipse class="o" cx="90" cy="40" rx="56" ry="11"/><path class="o" d="M62 38Q62 12 90 12T118 38Q90 46 62 38z"/>',
      enfumoir: '<path d="M108 54L146 44V112L108 104z"/><path class="l" d="M121 51V107M134 48V109"/><rect x="58" y="50" width="46" height="66" rx="5"/><path class="l" d="M58 64H104M58 102H104"/><path class="o" d="M56 50Q58 30 78 26L34 12L30 26L58 38M56 50H106Q104 28 78 26"/><path class="o" d="M56 50Q58 30 78 26Q104 28 106 50z"/><path class="l fumee" d="M24 16Q12 12 18 4T10 -8"/>',
      levecadres: '<path class="o" d="M34 100L128 22L138 34L46 110z"/><path d="M34 100L46 110L34 120Q24 126 18 118T22 104z"/><path d="M128 22L142 8Q150 4 154 10T150 22L138 34z"/><circle class="n" cx="122" cy="36" r="4"/>',
      fourchette: '<g transform="rotate(-18 90 60)"><path class="l" d="M94 36.0H164M94 41.6H164M94 47.2H164M94 52.8H164M94 58.4H164M94 64.0H164M94 69.6H164M94 75.2H164M94 80.8H164M94 86.4H164"/><path d="M62 54L82 32H92Q96 32 96 36V87Q96 91 92 91H82L62 69z"/><path class="o" d="M20 52H58Q64 52 64 57V66Q64 71 58 71H20Q10 71 10 61.5T20 52z"/><circle class="n" cx="21" cy="61.5" r="3"/></g>',
      extracteur: '<path class="l" d="M58 98L48 120M122 98L132 120"/><path d="M46 36V92Q46 106 90 106T134 92V36z"/><path class="l" d="M46 78Q50 90 90 90T134 78"/><ellipse class="o" cx="90" cy="36" rx="44" ry="13"/><path class="l" d="M90 36V10H120V20M66 28L114 44M114 28L66 44"/><circle class="n" cx="120" cy="22" r="5"/><path class="n" d="M130 86H146V92H142V100H136V94H130z"/>',
      maturateur: '<path d="M50 26V104Q50 114 90 114T130 104V26z"/><path class="o" d="M50 60Q90 70 130 60V104Q130 114 90 114T50 104z"/><ellipse cx="90" cy="26" rx="40" ry="11"/><path class="n" d="M84 16H96V24H84z"/><path class="n" d="M126 92H146V98H142V106H136V100H126z"/>',
    };
    SITE.materiel.forEach((m) => {
      const d = el("div", "outil"), s = el("div", "outil-dessin");
      s.setAttribute("aria-hidden", "true");
      s.innerHTML = `<svg viewBox="0 -12 180 140">${dessins[m.dessin] || ""}</svg>`;
      const x = el("div");
      x.append(el("h3", "", m.nom), el("p", "", m.texte));
      d.append(s, x); $("materiel").appendChild(d);
    });
  }

  // Questions fréquentes
  if ($("liste-questions")) SITE.questions.forEach((q) => {
    const d = el("details");
    d.appendChild(el("summary", "", q.titre)); d.appendChild(el("p", "", q.texte));
    $("liste-questions").appendChild(d);
  });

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
    document.querySelectorAll(".card, .etapes li, .actu, .value, .chiffres div, .moyens .moyen, .annee, .final, .outil").forEach((e) => {
      if (e.getBoundingClientRect().top < innerHeight) return;
      e.classList.add("apparait", "cache");
      vus.observe(e);
    });
  }

})();
