// Altura visible de verdad. Al entrar o volver al juego, algunos móviles dan por un momento la altura
// sin contar las barras del navegador y la barra inferior quedaría fuera de la pantalla.
(() => {
  const raiz = document.documentElement, vv = window.visualViewport;
  let puesta = 0;
  const medir = () => {
    // Con el teclado abierto o la página ampliada, la altura visible no es la de la pantalla
    if ((vv && Math.abs(vv.scale - 1) > .02) || /^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName)) return;
    const h = Math.round(Math.min(innerHeight, vv ? vv.height : innerHeight));
    if (scrollY) scrollTo(0, 0);
    if (h > 100 && h !== puesta) raiz.style.setProperty('--alto', (puesta = h) + 'px');
  };
  // La primera medida puede llegar antes de que se coloquen las barras: se repite un par de segundos
  const repetir = () => { medir(); [60, 250, 600, 1200, 2500].forEach(t => setTimeout(medir, t)); };
  vv?.addEventListener('resize', medir);
  vv?.addEventListener('scroll', medir);
  addEventListener('resize', medir);
  addEventListener('focusout', () => setTimeout(medir, 300));
  addEventListener('orientationchange', repetir);
  addEventListener('pageshow', repetir);
  document.addEventListener('visibilitychange', () => document.hidden || repetir());
  repetir();
})();
