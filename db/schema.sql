-- Travelcraft: países, textos y preguntas. Sin usuarios ni progreso (llegarán con GameHub).
CREATE TABLE IF NOT EXISTS paises (
  codigo     text PRIMARY KEY CHECK (codigo ~ '^[A-Z]{2}$'),
  ciudad     text NOT NULL,
  pais       text NOT NULL,
  monumento  text NOT NULL,
  lat        double precision NOT NULL,
  lon        double precision NOT NULL,
  suelo      text NOT NULL CHECK (suelo IN ('hierba', 'arena', 'piedra', 'nieve', 'agua')),
  titulo     text, -- en desuso: los textos están en la tabla textos
  texto      text, -- en desuso
  activo     boolean NOT NULL DEFAULT true
);

CREATE TABLE IF NOT EXISTS textos (
  clave      text PRIMARY KEY, -- país y número, por ejemplo ES-2. No cambiarla: identifica el texto al desplegar
  pais       text NOT NULL REFERENCES paises (codigo) ON DELETE CASCADE,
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

-- Paso de un texto por país a varios: conserva lo que ya hubiera en paises y preguntas
ALTER TABLE paises ALTER COLUMN titulo DROP NOT NULL;
ALTER TABLE paises ALTER COLUMN texto DROP NOT NULL;
ALTER TABLE preguntas ADD COLUMN IF NOT EXISTS texto text REFERENCES textos (clave) ON DELETE CASCADE;
INSERT INTO textos (clave, pais, titulo, texto)
  SELECT codigo || '-1', codigo, titulo, texto FROM paises WHERE titulo IS NOT NULL AND texto IS NOT NULL
  ON CONFLICT (clave) DO NOTHING;
UPDATE preguntas SET texto = pais || '-1' WHERE texto IS NULL;

-- Progreso de cada jugador. El id es el de su cuenta del gamehub
CREATE TABLE IF NOT EXISTS jugadores (
  id           text PRIMARY KEY,
  nombre       text NOT NULL,
  estado       jsonb, -- personaje, colores, complementos y mezclas
  creado       timestamptz NOT NULL DEFAULT now(),
  actualizado  timestamptz NOT NULL DEFAULT now()
);

-- Una foto por jugador, país y nivel. partida es el id del resultado en el gamehub: NULL si aún no se ha enviado
CREATE TABLE IF NOT EXISTS fotos (
  jugador    text NOT NULL REFERENCES jugadores (id) ON DELETE CASCADE,
  pais       text NOT NULL,
  nivel      smallint NOT NULL CHECK (nivel BETWEEN 0 AND 2),
  personaje  smallint NOT NULL,
  texto      text NOT NULL,
  puntos     smallint NOT NULL,
  imagen     bytea NOT NULL,
  fecha      timestamptz NOT NULL DEFAULT now(),
  partida    text,
  intento    timestamptz,
  PRIMARY KEY (jugador, pais, nivel)
);
