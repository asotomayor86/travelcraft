// Trae las preguntas (base de datos y, si falla, la copia incluida) y arranca el juego.
(async () => {
  const pedir = async (url, ms) => {
    const r = await fetch(url, { signal: AbortSignal.timeout(ms) });
    if (!r.ok) throw new Error(url + ': ' + r.status);
    return r.json();
  };
  const aviso = document.getElementById('cargando');
  try {
    const lista = await pedir('/api/preguntas', 6000).catch(() => pedir('/datos/preguntas.json', 15000));
    // Solo entran en el sorteo los países con monumento dibujado y al menos una pregunta por nivel
    window.PAISES = Object.fromEntries(lista
      .filter(p => MONUMENTOS[p.codigo] && [0, 1, 2].every(n => p.preguntas[n]?.length))
      .map(({ codigo, monumento, ...p }) => [codigo, { ...p, mon: monumento }]));
    const s = document.createElement('script');
    s.src = 'js/juego.js';
    s.onload = () => aviso.remove();
    s.onerror = () => { aviso.textContent = 'No se ha podido cargar el juego. Recarga la página.'; };
    document.body.append(s);
  } catch (e) {
    aviso.textContent = 'No se han podido cargar las preguntas. Recarga la página.';
  }
})();
