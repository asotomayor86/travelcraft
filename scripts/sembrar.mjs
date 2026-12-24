// Prepara las tablas y carga public/datos/preguntas.json en Neon.
//   --nuevos (así corre en cada despliegue): añade solo los países y textos que falten; no toca lo que ya exista.
//   sin opciones: además sobrescribe los textos y preguntas existentes con los del archivo.
import { readFileSync } from 'node:fs';
import { neon } from '@neondatabase/serverless';

const soloNuevos = process.argv.includes('--nuevos');
if (!process.env.DATABASE_URL) {
  if (soloNuevos) { console.log('Sin DATABASE_URL: no se siembra.'); process.exit(0); }
  console.error('Falta DATABASE_URL (cópiala en .env.local).');
  process.exit(1);
}
const sql = neon(process.env.DATABASE_URL);
const leer = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');

const sentencias = leer('db/schema.sql').replace(/--.*$/gm, '').split(';').map(s => s.trim()).filter(Boolean);
await sql.transaction(sentencias.map(s => sql.query(s)));

const paises = JSON.parse(leer('public/datos/preguntas.json'));
const hay = new Set((await sql`SELECT clave FROM textos`).map(t => t.clave));
const lote = [];
for (const p of paises) {
  lote.push(sql`
    INSERT INTO paises (codigo, ciudad, pais, monumento, lat, lon, suelo)
    VALUES (${p.codigo}, ${p.ciudad}, ${p.pais}, ${p.monumento}, ${p.lat}, ${p.lon}, ${p.suelo})
    ON CONFLICT (codigo) DO NOTHING`);
  for (const t of p.textos) {
    if (soloNuevos && hay.has(t.clave)) continue;
    lote.push(sql`
      INSERT INTO textos (clave, pais, titulo, texto) VALUES (${t.clave}, ${p.codigo}, ${t.titulo}, ${t.texto})
      ON CONFLICT (clave) DO UPDATE SET titulo = EXCLUDED.titulo, texto = EXCLUDED.texto`);
    t.preguntas.forEach((qs, nivel) => qs.forEach(q => lote.push(sql`
      INSERT INTO preguntas (pais, texto, nivel, enunciado, correcta, falsas)
      VALUES (${p.codigo}, ${t.clave}, ${nivel}, ${q.enunciado}, ${q.correcta}, ${q.falsas})
      ON CONFLICT (pais, nivel, enunciado) DO UPDATE SET texto = EXCLUDED.texto, correcta = EXCLUDED.correcta, falsas = EXCLUDED.falsas`)));
  }
}
await sql.transaction(lote);
const [n] = await sql`SELECT (SELECT count(*)::int FROM paises) AS paises, (SELECT count(*)::int FROM textos) AS textos, (SELECT count(*)::int FROM preguntas) AS preguntas`;
console.log(`Listo: ${n.paises} países, ${n.textos} textos y ${n.preguntas} preguntas.`);
