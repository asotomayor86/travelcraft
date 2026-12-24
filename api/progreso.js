import { ruta, sql } from './_lib/cuenta.js';

// PUT /api/progreso { estado } -> guarda personaje, colores, complementos y mezclas
export default ruta('PUT', async (req, res, u) => {
  const e = req.body?.estado, json = JSON.stringify(e ?? null);
  if (!e || typeof e !== 'object' || !Array.isArray(e.paint) || !Array.isArray(e.acc) || !Array.isArray(e.mixes) || json.length > 200_000) {
    return res.status(400).json({ error: 'Datos no válidos' });
  }
  await sql`INSERT INTO jugadores (id, nombre, estado) VALUES (${u.id}, ${u.nombre}, ${json}::jsonb)
    ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre, estado = EXCLUDED.estado, actualizado = now()`;
  res.status(200).json({ ok: true });
});
