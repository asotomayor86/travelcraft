import { readFileSync } from 'node:fs';
import { neon } from '@neondatabase/serverless';

const copia = JSON.parse(readFileSync(new URL('../public/datos/preguntas.json', import.meta.url), 'utf8'));

// GET /api/preguntas -> [{codigo, ciudad, pais, monumento, lat, lon, suelo, textos: [{clave, titulo, texto, preguntas: [fácil[], media[], difícil[]]}]}]
export default async function handler(req, res) {
  let datos = copia, origen = 'copia';
  if (process.env.DATABASE_URL) {
    try {
      const sql = neon(process.env.DATABASE_URL);
      const filas = await sql`
        SELECT p.codigo, p.ciudad, p.pais, p.monumento, p.lat, p.lon, p.suelo, t.clave, t.titulo, t.texto,
               json_agg(json_build_object('nivel', q.nivel, 'enunciado', q.enunciado, 'correcta', q.correcta, 'falsas', q.falsas) ORDER BY q.id) AS qs
        FROM paises p JOIN textos t ON t.pais = p.codigo AND t.activo JOIN preguntas q ON q.texto = t.clave AND q.activa
        WHERE p.activo GROUP BY p.codigo, t.clave ORDER BY p.codigo, t.clave`;
      if (filas.length) {
        const paises = new Map();
        for (const { qs, clave, titulo, texto, ...p } of filas) {
          if (!paises.has(p.codigo)) paises.set(p.codigo, { ...p, textos: [] });
          paises.get(p.codigo).textos.push({
            clave, titulo, texto,
            preguntas: [0, 1, 2].map(n => qs.filter(q => q.nivel === n).map(({ nivel, ...q }) => q)),
          });
        }
        datos = [...paises.values()];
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
