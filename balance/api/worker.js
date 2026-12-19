// API de la balance (Cloudflare Worker + base D1).
//   POST /mesures          : réservé aux balances (secret JETON_BALANCE)
//   GET  /mesures?jours=30 : lecture seule, utilisée par la page admin

const CORS = { "Access-Control-Allow-Origin": "*" };
const JOUR = 86400;

const json = (donnees, status = 200) =>
  new Response(JSON.stringify(donnees), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...CORS },
  });

// Compare les empreintes, pour ne rien révéler du jeton par le temps de réponse.
async function jetonValide(recu, attendu) {
  if (!attendu || attendu.length < 16) return false; // un code trop court se devine
  const hache = async (s) => new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)));
  const [a, b] = await Promise.all([hache(recu), hache(attendu)]);
  let ecart = 0;
  for (let i = 0; i < a.length; i++) ecart |= a[i] ^ b[i];
  return ecart === 0;
}

const nombre = (v, min, max) => typeof v === "number" && v >= min && v <= max;
const arrondi = (v) => Math.round(v * 10) / 10;

async function enregistrer(request, env) {
  const recu = (request.headers.get("Authorization") || "").replace(/^Bearer /, "");
  if (!(await jetonValide(recu, env.JETON_BALANCE))) return json({ erreur: "non autorisé" }, 401);

  const m = await request.json().catch(() => null);
  if (!m || !Number.isInteger(m.ruche) || !nombre(m.ruche, 1, 99) || !nombre(m.poids_kg, -5, 250))
    return json({ erreur: "mesure invalide" }, 400);

  const mesure = env.DB.prepare("INSERT INTO mesures (ruche, t, poids_kg, temp_c, batterie_v) VALUES (?, ?, ?, ?, ?)")
    .bind(
      m.ruche,
      Math.floor(Date.now() / 1000),
      m.poids_kg,
      nombre(m.temp_c, -50, 80) ? m.temp_c : null,
      nombre(m.batterie_v, 0, 10) ? m.batterie_v : null,
    );
  await env.DB.batch([env.DB.prepare("INSERT OR IGNORE INTO ruches (ruche) VALUES (?)").bind(m.ruche), mesure]);
  return json({ ok: true }, 201);
}

async function lireRuche(env, ruche, debut) {
  const derniere = await env.DB.prepare(
    "SELECT t, poids_kg, temp_c, batterie_v FROM mesures WHERE ruche = ? ORDER BY t DESC LIMIT 1",
  ).bind(ruche).first();
  if (!derniere) return null;

  // Mesure d'il y a N jours, à 3 h près : même heure, donc température comparable.
  const variation = async (n) => {
    const cible = derniere.t - n * JOUR;
    const m = await env.DB.prepare(
      "SELECT poids_kg FROM mesures WHERE ruche = ? AND t BETWEEN ? AND ? ORDER BY ABS(t - ?) LIMIT 1",
    ).bind(ruche, cible - 10800, cible + 10800, cible).first();
    return m ? arrondi(derniere.poids_kg - m.poids_kg) : null;
  };

  const [v1, v7, { results }] = await Promise.all([
    variation(1),
    variation(7),
    env.DB.prepare(
      "SELECT date(t, 'unixepoch') AS jour, AVG(poids_kg) AS poids FROM mesures WHERE ruche = ? AND t > ? GROUP BY jour ORDER BY jour",
    ).bind(ruche, debut).all(),
  ]);
  return {
    ruche,
    derniere: { ...derniere, poids_kg: arrondi(derniere.poids_kg) },
    variation_24h: v1,
    variation_7j: v7,
    jours: results.map((r) => ({ jour: r.jour, poids_kg: arrondi(r.poids) })),
  };
}

async function lire(url, env) {
  const jours = Number(url.searchParams.get("jours") || 30);
  if (!Number.isInteger(jours) || !nombre(jours, 1, 366)) return json({ erreur: "paramètres invalides" }, 400);

  const debut = Math.floor(Date.now() / 1000) - jours * JOUR;
  const { results } = await env.DB.prepare("SELECT ruche FROM ruches ORDER BY ruche").all();
  const ruches = await Promise.all(results.map((r) => lireRuche(env, r.ruche, debut)));
  return json({ ruches: ruches.filter(Boolean) });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== "/mesures") return json({ erreur: "introuvable" }, 404);
    try {
      if (request.method === "POST") return await enregistrer(request, env);
      if (request.method === "GET") return await lire(url, env);
      return json({ erreur: "méthode non autorisée" }, 405);
    } catch (e) {
      console.error(e);
      return json({ erreur: "erreur interne" }, 500);
    }
  },
};
