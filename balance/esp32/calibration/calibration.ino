// À lancer une fois pour trouver TARE et FACTEUR (moniteur série à 115200 bauds).
// 1. Plateau vide : note la valeur brute, c'est TARE.
// 2. Pose un poids connu, lourd si possible (10 à 20 kg) : note la valeur brute.
// 3. FACTEUR = (valeur avec poids - TARE) / poids en kg.
#include <HX711.h>

HX711 cellule;

void setup() {
  Serial.begin(115200);
  cellule.begin(25, 26);
}

void loop() {
  if (cellule.wait_ready_timeout(1000)) Serial.printf("Valeur brute : %ld\n", cellule.read_average(20));
  else Serial.println("HX711 muet : vérifie le câblage.");
  delay(1000);
}
