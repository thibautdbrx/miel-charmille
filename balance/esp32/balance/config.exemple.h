// Copie ce fichier sous le nom config.h, puis remplis-le.
// config.h contient tes mots de passe : il est ignoré par git.
#pragma once

#define WIFI_NOM        "nom-du-wifi"
#define WIFI_MOT_PASSE  "mot-de-passe"
#define API_URL         "https://balance-ruche.TON-COMPTE.workers.dev/mesures"
#define API_JETON       "le-meme-jeton-que-sur-cloudflare"

#define RUCHE           1
#define MINUTES_VEILLE  60

// Valeurs données par le programme "calibration"
#define TARE            0L        // valeur brute, plateau vide
#define FACTEUR         20000.0f  // unités brutes par kg

// Correction de température : kg de dérive par degré. Laisse 0 au début,
// puis ajuste en observant un poids fixe pendant quelques jours.
#define DERIVE_KG_PAR_DEGRE  0.0f
#define TEMP_REFERENCE       20.0f

// Mets 1 si la batterie est reliée à GPIO34 par un pont de 2 résistances égales.
#define MESURE_BATTERIE 0
