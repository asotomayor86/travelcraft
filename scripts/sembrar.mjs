// Crea las tablas y carga public/datos/preguntas.json en Neon. Se puede repetir: actualiza lo que ya exista.
// Con --si-vacia (así corre en cada despliegue) no toca nada si ya hay países ni falla si no hay base.
import { readFileSync } from 'node:fs';
import { neon } from '@neondatabase/serverless';

const soloVacia = process.argv.includes('--si-vacia');
if (!process.env.DATABASE_URL) {
  if (soloVacia) { console.log('Sin DATABASE_URL: no se siembra.'); process.exit(0); }
  console.error('Falta DATABASE_URL (cópiala en .env.local).');
  process.exit(1);
}
const sql = neon(process.env.DATABASE_URL);
const leer = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');

const sentencias = leer('db/schema.sql').replace(/--.*$/gm, '').split(';').map(s => s.trim()).filter(Boolean);
if (soloVacia) {
  for (const s of sentencias) await sql.query(s);
  const [{ n }] = await sql`SELECT count(*)::int AS n FROM paises`;
  if (n) { console.log(`La base ya tiene ${n} países: no se toca.`); process.exit(0); }
}
const paises = JSON.parse(leer('public/datos/preguntas.json'));
const lote = sentencias.map(s => sql.query(s));
for (const p of paises) {
  lote.push(sql`
    INSERT INTO paises (codigo, ciudad, pais, monumento, lat, lon, suelo, titulo, texto)
    VALUES (${p.codigo}, ${p.ciudad}, ${p.pais}, ${p.monumento}, ${p.lat}, ${p.lon}, ${p.suelo}, ${p.titulo}, ${p.texto})
    ON CONFLICT (codigo) DO UPDATE SET ciudad = EXCLUDED.ciudad, pais = EXCLUDED.pais, monumento = EXCLUDED.monumento,
      lat = EXCLUDED.lat, lon = EXCLUDED.lon, suelo = EXCLUDED.suelo, titulo = EXCLUDED.titulo, texto = EXCLUDED.texto`);
  p.preguntas.forEach((qs, nivel) => qs.forEach(q => lote.push(sql`
    INSERT INTO preguntas (pais, nivel, enunciado, correcta, falsas)
    VALUES (${p.codigo}, ${nivel}, ${q.enunciado}, ${q.correcta}, ${q.falsas})
    ON CONFLICT (pais, nivel, enunciado) DO UPDATE SET correcta = EXCLUDED.correcta, falsas = EXCLUDED.falsas`)));
}
await sql.transaction(lote);
const [n] = await sql`SELECT (SELECT count(*)::int FROM paises) AS paises, (SELECT count(*)::int FROM preguntas) AS preguntas`;
console.log(`Listo: ${n.paises} países y ${n.preguntas} preguntas.`);
