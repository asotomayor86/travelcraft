import { ruta, sql } from './_lib/cuenta.js';

// GET /api/imagen?id=ES-2 -> la foto, solo para su dueño
export default ruta('GET', async (req, res, u) => {
  const [, pais, n] = /^([A-Z]{2})-([012])$/.exec(req.query.id) || [];
  const [f] = pais ? await sql`SELECT encode(imagen, 'base64') AS b FROM fotos WHERE jugador = ${u.id} AND pais = ${pais} AND nivel = ${+n}` : [];
  if (!f) return res.status(404).json({ error: 'No existe' });
  res.setHeader('Content-Type', 'image/jpeg');
  res.setHeader('Cache-Control', 'private, max-age=31536000, immutable');
  res.setHeader('Vary', 'Cookie');
  res.status(200).send(Buffer.from(f.b, 'base64'));
});
