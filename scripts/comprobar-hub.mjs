// Dice si el gamehub acepta HUB_RESULT_SECRET. Solo lee: no envía resultados ni muestra la clave.
const hub = (process.env.HUB_URL || 'https://one-page-to-rule-them-all.vercel.app').replace(/\/+$/, '');
const clave = (process.env.HUB_RESULT_SECRET || '').trim();
if (!clave) {
  console.log('[hub] Sin HUB_RESULT_SECRET: no se comprueba.');
} else {
  try {
    const r = await fetch(`${hub}/api/games/travelcraft/profiles/`, {
      headers: { Authorization: `Bearer ${clave}` }, signal: AbortSignal.timeout(10000),
    });
    // 401: clave incorrecta. 404: clave buena, juego sin dar de alta. 200: clave buena y juego dado de alta.
    const m = { 401: 'CLAVE RECHAZADA', 404: 'CLAVE VÁLIDA (falta dar de alta el juego)', 200: 'CLAVE VÁLIDA' }[r.status];
    console.log(`[hub] ${m || 'Respuesta inesperada: ' + r.status}`);
  } catch (e) {
    console.log('[hub] No se pudo comprobar:', e.message);
  }
}
