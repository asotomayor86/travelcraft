import { ruta, sql } from './_lib/cuenta.js';

// GET /api/galeria?jugador=ID -> fotos de un jugador, para verlas desde las estadísticas del gamehub.
// Las puede ver cualquiera con cuenta del gamehub (la familia), nunca alguien sin sesión.
export default ruta('GET', async (req, res) => {
  const jugador = String(req.query.jugador || '');
  const [fotos, [{ total }]] = await Promise.all([
    sql`SELECT f.pais || '-' || f.nivel AS id, coalesce(p.pais, f.pais) AS pais, f.nivel, f.puntos, (extract(epoch FROM f.fecha) * 1000)::float8 AS fecha
        FROM fotos f LEFT JOIN paises p ON p.codigo = f.pais WHERE f.jugador = ${jugador} ORDER BY f.fecha DESC`,
    sql`SELECT count(*)::int * 3 AS total FROM paises WHERE activo`,
  ]);
  res.status(200).json({ fotos, total });
});
