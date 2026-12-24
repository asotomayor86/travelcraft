import { readFileSync } from 'node:fs';
import { neon } from '@neondatabase/serverless';

const copia = JSON.parse(readFileSync(new URL('../public/datos/preguntas.json', import.meta.url), 'utf8'));

// GET /api/preguntas -> [{codigo, ciudad, pais, monumento, lat, lon, suelo, titulo, texto, preguntas: [fácil[], media[], difícil[]]}]
export default async function handler(req, res) {
  let datos = copia, origen = 'copia';
  if (process.env.DATABASE_URL) {
    try {
      const sql = neon(process.env.DATABASE_URL);
      const filas = await sql`
        SELECT p.codigo, p.ciudad, p.pais, p.monumento, p.lat, p.lon, p.suelo, p.titulo, p.texto,
               json_agg(json_build_object('nivel', q.nivel, 'enunciado', q.enunciado, 'correcta', q.correcta, 'falsas', q.falsas) ORDER BY q.id) AS qs
        FROM paises p JOIN preguntas q ON q.pais = p.codigo AND q.activa
        WHERE p.activo GROUP BY p.codigo ORDER BY p.codigo`;
      if (filas.length) {
        datos = filas.map(({ qs, ...p }) => ({
          ...p,
          preguntas: [0, 1, 2].map(n => qs.filter(q => q.nivel === n).map(({ nivel, ...q }) => q)),
        }));
        origen = 'neon';
      }
    } catch (e) {
      console.error('Neon no responde, se usa la copia incluida:', e.message);
    }
  }
  res.setHeader('X-Origen', origen);
  res.setHeader('Cache-Control', origen === 'neon' ? 'public, s-maxage=300, stale-while-revalidate=86400' : 'public, s-maxage=30');
  res.status(200).json(datos);
}
