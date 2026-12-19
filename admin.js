// Page admin : poids de chaque ruche. Les données viennent de l'API (voir balance/).
(function () {
  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, txt) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt !== undefined) e.textContent = txt;
    return e;
  };
  const JOUR = 864e5;
  const demo = new URLSearchParams(location.search).has("demo");
  const kg = (v) => v.toLocaleString("fr-FR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const jourFr = (j) => new Date(j + "T12:00:00").toLocaleDateString("fr-FR", { day: "numeric", month: "long" });
  const ecart = (v, duree) => v === 0 ? "Stable sur " + duree : (v > 0 ? "+" : "−") + kg(Math.abs(v)) + " kg en " + duree;
  let demande = 0;

  function simuler(n) {
    return [38, 31, 44].map((depart, r) => {
      const jours = [];
      for (let i = n - 1; i >= 0; i--) {
        const p = depart + Math.sin(i / 9 + r) * 4 + Math.sin(i * 2) * 0.25;
        jours.push({ jour: new Date(Date.now() - i * JOUR).toISOString().slice(0, 10), poids_kg: Math.round(p * 10) / 10 });
      }
      const fin = jours[n - 1].poids_kg;
      const diff = (k) => Math.round((fin - jours[n - 1 - k].poids_kg) * 10) / 10;
      return {
        ruche: r + 1,
        derniere: { t: Date.now() / 1000 - (r === 2 ? 30 * 3600 : 600), poids_kg: fin, temp_c: 6.5 + r, batterie_v: r === 1 ? 3.4 : 3.9 },
        variation_24h: diff(1), variation_7j: diff(7), jours,
      };
    });
  }

  function courbe(jours) {
    const boite = el("div");
    const temps = jours.map((j) => Date.parse(j.jour));
    const poids = jours.map((j) => j.poids_kg);
    const t0 = temps[0], t1 = temps[temps.length - 1];
    // Au moins 4 kg d'amplitude, pour ne pas dramatiser de petites variations.
    const min = Math.min(...poids), max = Math.max(...poids);
    const demi = Math.max(2, (max - min) / 2 * 1.1);
    const bas = Math.floor((min + max) / 2 - demi), haut = Math.ceil((min + max) / 2 + demi);
    const x = (t) => (t - t0) / (t1 - t0) * 100;
    const y = (p) => (haut - p) / (haut - bas) * 100;
    // La ligne s'interrompt quand il manque des jours.
    const d = jours.map((j, i) => (i && temps[i] - temps[i - 1] <= JOUR ? "L" : "M") + x(temps[i]).toFixed(2) + " " + y(poids[i]).toFixed(2)).join("");

    const legende = "Poids moyen par jour, en kg";
    const lecture = el("p", "balance-note", legende);
    const zone = el("div", "trace");
    zone.innerHTML = '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path class="grille" d="M0 0H100M0 50H100M0 100H100"/><path class="ligne" d="' + d + '"/></svg>';
    [haut, (haut + bas) / 2, bas].forEach((v, i) => {
      const s = el("span", "", v.toLocaleString("fr-FR"));
      s.style.top = i * 50 + "%";
      zone.appendChild(s);
    });
    const point = el("i"), repere = el("u");
    const viser = (i) => {
      point.style.left = repere.style.left = x(temps[i]) + "%";
      point.style.top = y(poids[i]) + "%";
    };
    const repos = () => { viser(jours.length - 1); repere.hidden = true; lecture.textContent = legende; };
    repos();
    zone.append(repere, point);
    zone.addEventListener("pointermove", (e) => {
      const r = zone.getBoundingClientRect();
      const t = t0 + (e.clientX - r.left) / r.width * (t1 - t0);
      let i = 0;
      temps.forEach((v, k) => { if (Math.abs(v - t) < Math.abs(temps[i] - t)) i = k; });
      viser(i);
      repere.hidden = false;
      lecture.textContent = jourFr(jours[i].jour) + " : " + kg(poids[i]) + " kg";
    });
    zone.addEventListener("pointerleave", repos);
    const axe = el("p", "balance-axe balance-note");
    axe.append(el("span", "", jourFr(jours[0].jour)), el("span", "", jourFr(jours[jours.length - 1].jour)));

    const detail = el("details");
    detail.appendChild(el("summary", "", "Voir les chiffres"));
    const table = el("table");
    table.innerHTML = "<thead><tr><th>Jour</th><th>Poids moyen</th></tr></thead>";
    const corps = el("tbody");
    jours.slice().reverse().forEach((j) => {
      const tr = el("tr");
      tr.append(el("td", "", jourFr(j.jour)), el("td", "", kg(j.poids_kg) + " kg"));
      corps.appendChild(tr);
    });
    table.appendChild(corps);
    detail.appendChild(table);
    boite.append(lecture, zone, axe, detail);
    return boite;
  }

  function carte(r) {
    const D = r.derniere;
    const bloc = el("section", "ruche");
    bloc.appendChild(el("h2", "", "Ruche " + r.ruche));
    const grille = el("div", "balance"), infos = el("div");
    const p = el("p", "balance-poids");
    p.append(el("b", "", kg(D.poids_kg)), " kg");
    infos.appendChild(p);
    if (r.variation_24h !== null) infos.appendChild(el("p", "balance-variation", ecart(r.variation_24h, "24 heures")));
    if (r.variation_7j !== null) infos.appendChild(el("p", "", ecart(r.variation_7j, "7 jours")));
    infos.appendChild(el("p", "balance-note", "Pesée du " + new Date(D.t * 1000).toLocaleString("fr-FR", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" })));
    const mesures = [];
    if (D.temp_c !== null) mesures.push("Température : " + kg(D.temp_c) + " °C");
    if (D.batterie_v !== null) mesures.push("Batterie : " + D.batterie_v.toLocaleString("fr-FR", { maximumFractionDigits: 2 }) + " V");
    if (mesures.length) infos.appendChild(el("p", "balance-note", mesures.join(", ")));
    const heures = Math.floor((Date.now() / 1000 - D.t) / 3600);
    if (heures >= 3) infos.appendChild(el("p", "alerte", "Aucune pesée depuis " + (heures < 48 ? heures + " heures" : Math.floor(heures / 24) + " jours")));
    if (D.batterie_v !== null && D.batterie_v < 3.5) infos.appendChild(el("p", "alerte", "Batterie à recharger"));
    grille.append(infos, r.jours.length > 1 ? courbe(r.jours) : el("p", "balance-note", "Pas encore assez de jours pour tracer la courbe."));
    bloc.appendChild(grille);
    return bloc;
  }

  function afficher(ruches) {
    $("outils").hidden = false;
    $("admin-message").textContent = ruches.length ? "" : "Aucune mesure reçue pour le moment.";
    $("liste-ruches").replaceChildren(...ruches.map(carte));
  }

  async function charger() {
    const jours = Number($("periode").value);
    if (demo) return afficher(simuler(jours));
    const numero = ++demande;
    $("admin-message").textContent = "Chargement…";
    try {
      const rep = await fetch(SITE.balances.replace(/\/$/, "") + "/mesures?jours=" + jours);
      if (numero !== demande) return;
      if (!rep.ok) throw new Error("HTTP " + rep.status);
      const m = await rep.json();
      if (numero === demande) afficher(m.ruches);
    } catch (e) {
      console.warn(e);
      if (numero === demande) $("admin-message").textContent = "Impossible de joindre les balances. Vérifie ta connexion, puis recharge la page.";
    }
  }

  $("periode").addEventListener("change", charger);

  if (demo) $("admin-titre").textContent += " (données simulées)";
  if (demo || SITE.balances) charger();
  else $("admin-message").textContent = "Les balances ne sont pas encore branchées.";
})();
