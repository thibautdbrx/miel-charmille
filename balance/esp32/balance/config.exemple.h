// Copie ce fichier sous le nom config.h, puis remplis-le.
// config.h contient tes mots de passe : il est ignoré par git.
#pragma once

#define WIFI_NOM        "nom-du-wifi"
#define WIFI_MOT_PASSE  "mot-de-passe"
#define API_URL         "https://balance-ruche.TON-COMPTE.workers.dev/mesures"
#define API_JETON       "le-meme-jeton-que-sur-cloudflare"

#define MINUTES_ENTRE_PESEES  60
#define TEMP_REFERENCE        20.0f

struct Ruche {
  int numero;      // numéro affiché sur la page admin
  int dt, sck;     // broches du module HX711 de cette ruche
  long tare;       // valeur brute, plateau vide        (programme "calibration")
  float facteur;   // unités brutes par kg              (programme "calibration")
  float derive;    // kg de dérive par degré : laisse 0 au début, puis ajuste
                   // en observant un poids fixe pendant quelques jours
};

// Une ligne par ruche : supprime celles qui ne servent pas.
const Ruche RUCHES[] = {
  { 1, 25, 26, 0L, 20000.0f, 0.0f },
  { 2, 32, 33, 0L, 20000.0f, 0.0f },
  { 3, 18, 19, 0L, 20000.0f, 0.0f },
  { 4, 22, 23, 0L, 20000.0f, 0.0f },
};
