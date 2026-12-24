-- Travelcraft: países, textos y preguntas. Sin usuarios ni progreso (llegarán con GameHub).
CREATE TABLE IF NOT EXISTS paises (
  codigo     text PRIMARY KEY CHECK (codigo ~ '^[A-Z]{2}$'),
  ciudad     text NOT NULL,
  pais       text NOT NULL,
  monumento  text NOT NULL,
  lat        double precision NOT NULL,
  lon        double precision NOT NULL,
  suelo      text NOT NULL CHECK (suelo IN ('hierba', 'arena', 'piedra', 'nieve', 'agua')),
  titulo     text NOT NULL,
  texto      text NOT NULL,
  activo     boolean NOT NULL DEFAULT true
);

CREATE TABLE IF NOT EXISTS preguntas (
  id         integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  pais       text NOT NULL REFERENCES paises (codigo) ON DELETE CASCADE,
  nivel      smallint NOT NULL CHECK (nivel BETWEEN 0 AND 2), -- 0 fácil, 1 media, 2 difícil
  enunciado  text NOT NULL,
  correcta   text NOT NULL,
  falsas     text[] NOT NULL CHECK (cardinality(falsas) = 3),
  activa     boolean NOT NULL DEFAULT true,
  UNIQUE (pais, nivel, enunciado)
);
