import { HUB, sql } from './cuenta.js';

const NIVEL = ['fácil', 'media', 'difícil'];

/**
 * Envía al gamehub las fotos de un jugador que aún no constan. Si falla (o el juego no está dado de alta),
 * quedan pendientes y se reintenta la próxima vez. La marca "intento" evita enviar dos veces a la vez.
 */
export async function enviarPendientes(jugador) {
  const secreto = (process.env.HUB_RESULT_SECRET || '').trim();
  if (!secreto) return;
  const fotos = await sql`
    UPDATE fotos SET intento = now() WHERE (jugador, pais, nivel) IN (
      SELECT jugador, pais, nivel FROM fotos WHERE jugador = ${jugador} AND partida IS NULL
        AND (intento IS NULL OR intento < now() - interval '2 minutes') ORDER BY fecha LIMIT 8)
    RETURNING pais, nivel, puntos, (SELECT p.pais FROM paises p WHERE p.codigo = fotos.pais) AS nombre`;
  await Promise.all(fotos.map(async f => {
    try {
      const r = await fetch(`${HUB}/api/games/travelcraft/result/`, {
        method: 'POST', signal: AbortSignal.timeout(8000),
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${secreto}` },
        body: JSON.stringify({ kind: 'ranked', notes: `Selfie en ${f.nombre || f.pais} (${NIVEL[f.nivel]})`, results: [{ userId: jugador, result: 'win', score: f.puntos }] }),
      });
      if (!r.ok) throw new Error(`respondió ${r.status}`);
      const { matchId } = await r.json();
      await sql`UPDATE fotos SET partida = ${String(matchId)} WHERE jugador = ${jugador} AND pais = ${f.pais} AND nivel = ${f.nivel}`;
    } catch (e) {
      console.error('Puntos pendientes de enviar al gamehub:', e.message);
    }
  }));
}
