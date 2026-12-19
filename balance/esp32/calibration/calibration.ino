// À lancer une fois pour régler chaque balance (moniteur série à 115200 bauds).
// Pour chaque ruche :
// 1. Plateau vide : note la valeur brute, c'est "tare".
// 2. Pose un poids connu, lourd si possible (10 à 20 kg) : note la valeur brute.
// 3. facteur = (valeur avec poids - tare) / poids en kg.
#include <HX711.h>

// Mêmes broches que dans config.h : { numéro, DT, SCK }
const int BALANCES[][3] = { { 1, 25, 26 }, { 2, 32, 33 }, { 3, 18, 19 }, { 4, 22, 23 } };
const int NB = sizeof(BALANCES) / sizeof(BALANCES[0]);
HX711 cellules[NB];

void setup() {
  Serial.begin(115200);
  for (int i = 0; i < NB; i++) cellules[i].begin(BALANCES[i][1], BALANCES[i][2]);
}

void loop() {
  for (int i = 0; i < NB; i++) {
    if (cellules[i].wait_ready_timeout(1000)) Serial.printf("Ruche %d : %ld\n", BALANCES[i][0], cellules[i].read_average(10));
    else Serial.printf("Ruche %d : HX711 muet ou absent\n", BALANCES[i][0]);
  }
  Serial.println();
  delay(1000);
}
