CREATE TABLE IF NOT EXISTS ruches (ruche INTEGER PRIMARY KEY);
CREATE TABLE IF NOT EXISTS mesures (
  id INTEGER PRIMARY KEY,
  ruche INTEGER NOT NULL,
  t INTEGER NOT NULL,          -- secondes Unix, posées par le serveur
  poids_kg REAL NOT NULL,
  temp_c REAL,
  batterie_v REAL
);
CREATE INDEX IF NOT EXISTS mesures_ruche_t ON mesures (ruche, t);
