import { ruta, sql } from './_lib/cuenta.js';
import { enviarPendientes } from './_lib/puntos.js';

// POST /api/foto { id: 'ES-2', personaje, texto, enunciado, respuesta, imagen } -> { nueva, puntos }
// Comprueba la respuesta en la base antes de dar la foto. Cada país y nivel puntúa una sola vez.
export default ruta('POST', async (req, res, u) => {
  const { id, personaje, texto, enunciado, respuesta, imagen } = req.body || {};
  const [, pais, n] = /^([A-Z]{2})-([012])$/.exec(id) || [], nivel = +n;
  const base64 = /^data:image\/jpeg;base64,(\/9j\/[A-Za-z0-9+/=]+)$/.exec(imagen)?.[1];
  if (!pais || !base64 || base64.length > 1_400_000 || !Number.isInteger(personaje) || personaje < 0 || personaje > 50) {
    return res.status(400).json({ error: 'Datos no válidos' });
  }
  const [ok] = await sql`SELECT 1 AS si FROM preguntas WHERE pais = ${pais} AND nivel = ${nivel} AND texto = ${String(texto)}
    AND enunciado = ${String(enunciado)} AND correcta = ${String(respuesta)}`;
  if (!ok) return res.status(400).json({ error: 'Respuesta no válida' });
  const puntos = nivel + 1;
  const [, nuevas] = await sql.transaction([
    sql`INSERT INTO jugadores (id, nombre) VALUES (${u.id}, ${u.nombre}) ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre`,
    sql`INSERT INTO fotos (jugador, pais, nivel, personaje, texto, puntos, imagen)
      VALUES (${u.id}, ${pais}, ${nivel}, ${personaje}, ${texto}, ${puntos}, decode(${base64}, 'base64'))
      ON CONFLICT (jugador, pais, nivel) DO NOTHING RETURNING pais`,
  ]);
  if (nuevas.length) await enviarPendientes(u.id).catch(e => console.error('enviarPendientes:', e.message));
  res.status(200).json({ nueva: nuevas.length > 0, puntos });
});
