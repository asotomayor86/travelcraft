// Trae las preguntas (base de datos y, si falla, la copia incluida) y arranca el juego.
(async () => {
  const pedir = async (url, ms) => {
    const r = await fetch(url, { signal: AbortSignal.timeout(ms) });
    if (!r.ok) throw new Error(url + ': ' + r.status);
    return r.json();
  };
  const aviso = document.getElementById('cargando');
  try {
    // Rutas relativas: el juego vive en la raíz de Vercel y también en gamehub.family/travelcraft/
    const [lista, cuenta] = await Promise.all([
      pedir('api/preguntas/', 6000).catch(() => pedir('datos/preguntas.json', 15000)),
      pedir('api/yo/', 12000).catch(() => ({ usuario: null, error: true })),
    ]);
    window.CUENTA = cuenta;
    // Solo entran en el sorteo los países con monumento dibujado y con algún texto que tenga pregunta en los tres niveles
    window.PAISES = Object.fromEntries(lista
      .map(p => ({ ...p, textos: p.textos.filter(t => [0, 1, 2].every(n => t.preguntas[n]?.length)) }))
      .filter(p => MONUMENTOS[p.codigo] && p.textos.length)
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
