import { ruta, sql } from './_lib/cuenta.js';
import { enviarPendientes } from './_lib/puntos.js';

// GET /api/yo -> { usuario: null } sin sesión, o { usuario: {nombre}, estado, fotos: [{id, personaje, texto, puntos, fecha}] }
export default ruta('GET', async (req, res, u) => {
  if (!u) return res.status(200).json({ usuario: null });
  const [[j], fotos] = await Promise.all([
    sql`SELECT estado FROM jugadores WHERE id = ${u.id}`,
    sql`SELECT pais || '-' || nivel AS id, personaje, texto, puntos, (extract(epoch FROM fecha) * 1000)::float8 AS fecha, partida IS NULL AS pendiente
        FROM fotos WHERE jugador = ${u.id} ORDER BY fecha`,
  ]);
  if (fotos.some(f => f.pendiente)) await enviarPendientes(u.id);
  res.status(200).json({ usuario: { nombre: u.nombre }, estado: j?.estado ?? null, fotos: fotos.map(({ pendiente, ...f }) => f) });
}, { anonimo: true });
