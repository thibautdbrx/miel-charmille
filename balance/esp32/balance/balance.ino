// Balance de ruche : réveil, pesée, envoi en HTTPS, puis veille profonde.
// Carte : FireBeetle 2 ESP32-E (DFR0654) ou autre ESP32 classique. Bibliothèques : "HX711" (bogde), "OneWire", "DallasTemperature".
#include <WiFi.h>
#include <WiFiClientSecure.h>
#include <HTTPClient.h>
#include <HX711.h>
#include <OneWire.h>
#include <DallasTemperature.h>
#include <driver/gpio.h>
#include "config.h"
#include "certificats.h"

const int PIN_HX711_DT = 25;
const int PIN_HX711_SCK = 26;
const int PIN_SONDE = 4;
const int PIN_BATTERIE = 34;

HX711 cellule;
OneWire fil(PIN_SONDE);
DallasTemperature sonde(&fil);

void dormir() {
  WiFi.disconnect(true);
  WiFi.mode(WIFI_OFF);
  // SCK maintenu à l'état haut : le HX711 reste éteint pendant la veille.
  cellule.power_down();
  gpio_hold_en((gpio_num_t)PIN_HX711_SCK);
  esp_sleep_enable_timer_wakeup((uint64_t)MINUTES_VEILLE * 60ULL * 1000000ULL);
  esp_deep_sleep_start();
}

// Médiane de 15 lectures : une rafale de vent ou un parasite ne fausse pas la pesée.
bool lireBrut(long &resultat) {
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

void setup() {
  Serial.begin(115200);

  gpio_hold_dis((gpio_num_t)PIN_HX711_SCK);
  cellule.begin(PIN_HX711_DT, PIN_HX711_SCK);
  cellule.power_up();
  delay(500);

  sonde.begin();
  sonde.requestTemperatures();
  float temp = sonde.getTempCByIndex(0);
  bool tempOk = temp > -50 && temp < 80 && temp != 85.0f;

  long brut;
  if (!lireBrut(brut)) {
    Serial.println("HX711 muet : vérifie le câblage.");
    dormir();
  }
  float poids = (brut - TARE) / FACTEUR;
  if (tempOk) poids -= DERIVE_KG_PAR_DEGRE * (temp - TEMP_REFERENCE);

  String corps = "{\"ruche\":" + String(RUCHE) + ",\"poids_kg\":" + String(poids, 2);
  if (tempOk) corps += ",\"temp_c\":" + String(temp, 1);
  if (MESURE_BATTERIE) corps += ",\"batterie_v\":" + String(analogReadMilliVolts(PIN_BATTERIE) * 2 / 1000.0f, 2);
  corps += "}";
  Serial.println(corps);

  if (!connecterWifi()) Serial.println("Wi-Fi indisponible, nouvel essai au prochain réveil.");
  else if (!envoyer(corps) && !envoyer(corps)) Serial.println("Envoi impossible.");

  dormir();
}

void loop() {}
