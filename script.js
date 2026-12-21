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
    `<div class="wrap topbar-in"><a href="index.html" class="brand"><span></span></a><nav aria-label="Pages">${nav}</nav></div>`;
  $("entete").querySelector(".brand span").textContent = SITE.nom;
  $("pied").innerHTML = `<div class="wrap"></div>`;
  $("pied").firstChild.textContent = "© " + new Date().getFullYear() + " " + SITE.nom + " · ";
  const legal = el("a", "", "Mentions légales");
  legal.href = "mentions-legales.html";
  $("pied").firstChild.appendChild(legal);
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

  // Le pot qui se remplit pendant qu'on fait défiler les étapes (0 à 500 g)
  if ($("pot")) {
    const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let attente = false;
    const remplir = () => {
      attente = false;
      const b = $("etapes").getBoundingClientRect(), repere = innerHeight * 0.6;
      const p = calme ? 1 : Math.min(1, Math.max(0, (repere - b.top) / (b.height - innerHeight * 0.25)));
      $("pot").style.setProperty("--plein", p);
      $("poids").textContent = Math.round(p * 500);
    };
    const demander = () => { if (!attente) { attente = true; requestAnimationFrame(remplir); } };
    addEventListener("scroll", demander, { passive: true });
    addEventListener("resize", demander);
    addEventListener("load", remplir);
    remplir();
  }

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
      b.appendChild(el("h3", "", p.nom));
      b.appendChild(el("p", "", p.description));
      const foot = el("div", "card-foot");
      foot.appendChild(el("strong", "", p.prix));
      foot.appendChild(el("span", "tag " + (p.dispo ? "ok" : "off"), p.dispo ? "Disponible" : "Épuisé"));
      b.appendChild(foot);
      c.appendChild(b);
      $("liste-produits").appendChild(c);
    });
  }

  if ($("promo")) { if (SITE.promo) $("promo").textContent = SITE.promo; else $("promo").remove(); }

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
      txt.appendChild(el("h3", "", a.titre));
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
    const C = SITE.contact;
    $("contact-texte").textContent = C.texte;
    const add = (label, text, href, blank) => {
      const li = el("li");
      const n = href ? el("a", "", label + text) : el("span", "", label + text);
      if (href) { n.href = href; if (blank) { n.target = "_blank"; n.rel = "noopener"; } }
      li.appendChild(n);
      $("contact-liste").appendChild(li);
    };
    if (C.telephone) add("Tél. : ", C.telephone, "tel:" + C.telephone.replace(/\s/g, ""));
    if (C.email) add("Email : ", C.email, "mailto:" + C.email);
    if (C.lieu) add("Ruchers : ", C.lieu);
    if (C.facebook) add("", "Écrire sur Facebook", C.facebook, true);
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

})();
