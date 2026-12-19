// Balances de ruches : une carte ESP32 sur secteur, un module HX711 par ruche.
// Pèse chaque ruche, envoie en HTTPS, attend, puis redémarre pour repartir à neuf.
// Carte : ESP32 DevKit. Bibliothèques : "HX711" (bogde), "OneWire", "DallasTemperature".
#include <WiFi.h>
#include <WiFiClientSecure.h>
#include <HTTPClient.h>
#include <HX711.h>
#include <OneWire.h>
#include <DallasTemperature.h>
#include "config.h"
#include "certificats.h"

const int PIN_SONDE = 4;
const int NB_RUCHES = sizeof(RUCHES) / sizeof(RUCHES[0]);
const int MINUTES_APRES_ECHEC = 5;

HX711 cellules[NB_RUCHES];
OneWire fil(PIN_SONDE);
DallasTemperature sonde(&fil);

// Médiane de 15 lectures : une rafale de vent ou un parasite ne fausse pas la pesée.
bool lireBrut(HX711 &cellule, long &resultat) {
  const int N = 15;
  long v[N];
  for (int i = 0; i < N; i++) {
    if (!cellule.wait_ready_timeout(1000)) return false;
    long x = cellule.read();
    int j = i;
    while (j > 0 && v[j - 1] > x) { v[j] = v[j - 1]; j--; }
    v[j] = x;
  }
  resultat = v[N / 2];
  return true;
}

bool connecterWifi() {
  WiFi.mode(WIFI_STA);
  WiFi.begin(WIFI_NOM, WIFI_MOT_PASSE);
  unsigned long debut = millis();
  while (WiFi.status() != WL_CONNECTED) {
    if (millis() - debut > 20000) return false;
    delay(200);
  }
  return true;
}

bool envoyer(const String &corps) {
  WiFiClientSecure client;
  client.setCACert(CERTIFICATS);
  HTTPClient http;
  http.setTimeout(10000);
  if (!http.begin(client, API_URL)) return false;
  http.addHeader("Content-Type", "application/json");
  http.addHeader("Authorization", "Bearer " API_JETON);
  int code = http.POST(corps);
  Serial.printf("Réponse du serveur : %d\n", code);
  http.end();
  return code == 201;
}

// Renvoie true si toutes les pesées réussies ont bien été envoyées.
bool peserEtEnvoyer() {
  sonde.begin();
  sonde.requestTemperatures();
  float temp = sonde.getTempCByIndex(0);
  bool tempOk = temp > -50 && temp < 80;

  // Pesées d'abord, Wi-Fi ensuite : la radio éteinte perturbe moins les capteurs.
  String messages[NB_RUCHES];
  for (int i = 0; i < NB_RUCHES; i++) {
    const Ruche &r = RUCHES[i];
    long brut;
    if (!lireBrut(cellules[i], brut)) {
      Serial.printf("Ruche %d : HX711 muet, vérifie le câblage.\n", r.numero);
      continue;
    }
    float poids = (brut - r.tare) / r.facteur;
    if (tempOk) poids -= r.derive * (temp - TEMP_REFERENCE);
    messages[i] = "{\"ruche\":" + String(r.numero) + ",\"poids_kg\":" + String(poids, 2);
    if (tempOk) messages[i] += ",\"temp_c\":" + String(temp, 1);
    messages[i] += "}";
    Serial.println(messages[i]);
  }

  if (!connecterWifi()) {
    Serial.println("Wi-Fi indisponible.");
    return false;
  }
  bool ok = true;
  for (int i = 0; i < NB_RUCHES; i++) {
    if (messages[i].length() && !envoyer(messages[i])) ok = false;
  }
  return ok;
}

void setup() {
  Serial.begin(115200);
  for (int i = 0; i < NB_RUCHES; i++) cellules[i].begin(RUCHES[i].dt, RUCHES[i].sck);
  delay(1000);

  bool ok = peserEtEnvoyer();
  WiFi.disconnect(true);
  WiFi.mode(WIFI_OFF);

  int minutes = ok ? MINUTES_ENTRE_PESEES : MINUTES_APRES_ECHEC;
  Serial.printf("Prochaine pesée dans %d minutes.\n", minutes);
  delay((unsigned long)minutes * 60000UL);
  ESP.restart();
}

void loop() {}
