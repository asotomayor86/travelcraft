import { createHash } from 'node:crypto';
import { neon } from '@neondatabase/serverless';

export const HUB = (process.env.HUB_URL || 'https://one-page-to-rule-them-all.vercel.app').replace(/\/+$/, '');
export const sql = process.env.DATABASE_URL ? neon(process.env.DATABASE_URL) : null;

const recientes = new Map(); // sesión -> { usuario, hasta }: evita preguntar al hub en cada foto

/**
 * Quién juega, según la sesión del gamehub. El navegador manda su cookie (compartida en gamehub.family)
 * y es el hub quien dice de quién es: nunca se acepta un id enviado por el cliente.
 * Devuelve { id, nombre } o null si no hay sesión; lanza un error si el hub no responde.
 */
export async function usuario(req) {
  const cookie = (req.headers.cookie || '').split(/;\s*/).filter(c => /^(__Secure-)?neon-auth\./.test(c)).join('; ');
  if (!cookie) return null;
  const clave = createHash('sha256').update(cookie).digest('hex');
  const r = recientes.get(clave);
  if (r && r.hasta > Date.now()) return r.usuario;
  const res = await fetch(`${HUB}/api/auth/get-session/`, { headers: { cookie, accept: 'application/json' }, signal: AbortSignal.timeout(7000) });
  if (!res.ok && res.status !== 401) throw new Error(`El gamehub respondió ${res.status}`);
  const u = res.ok ? (await res.json())?.user : null;
  const quien = u?.id ? { id: String(u.id), nombre: String(u.name || 'Jugador').slice(0, 60) } : null;
  if (recientes.size > 500) recientes.clear();
  if (quien) recientes.set(clave, { usuario: quien, hasta: Date.now() + 60_000 });
  return quien;
}

/** Envuelve una función de la API: método, sesión y errores. Las escrituras exigen una cabecera propia (evita CSRF). */
export const ruta = (metodo, fn, { anonimo = false } = {}) => async (req, res) => {
  res.setHeader('Cache-Control', 'private, no-store');
  try {
    if (req.method !== metodo) return res.status(405).json({ error: 'Método no permitido' });
    if (metodo !== 'GET' && req.headers['x-travelcraft'] !== '1') return res.status(403).json({ error: 'Petición no permitida' });
    const u = await usuario(req);
    if (!u && !anonimo) return res.status(401).json({ error: 'Sin sesión' });
    if (u && !sql) return res.status(503).json({ error: 'Sin base de datos' });
    return await fn(req, res, u);
  } catch (e) {
    console.error(req.url, e.message);
    return res.status(503).json({ error: 'No disponible' });
  }
};
