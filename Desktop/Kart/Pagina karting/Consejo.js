// Consejo.js
document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('scrollBar');

  // Si ya tienes el svg incrustado manualmente puedes omitir la inyección.
  // Aquí inyectamos un SVG con una curva (puedes ajustar la curva modificando el 'd').
  container.innerHTML = `
  <svg viewBox="0 0 100 700" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <!-- Path de fondo (contorno) -->
    <path id="scrollTrack" d="M70 0 
      C20 80, 20 120, 70 200
      S120 320, 70 400
      S20 520, 70 600
      S120 680, 70 700" />
      
    <!-- Path de frente que se rellena -->
    <path id="scrollFill" d="M70 0 
      C20 80, 20 120, 70 200
      S120 320, 70 400
      S20 520, 70 600
      S120 680, 70 700" />
      
    <!-- Thumb (círculo indicador) -->
    <circle id="thumb" cx="0" cy="0" r="6" />
  </svg>
`;


  const fillPath = container.querySelector('path#scrollFill');
  const thumb = container.querySelector('circle#thumb');

  // preparar stroke dash
  const totalLen = fillPath.getTotalLength();
  fillPath.style.strokeDasharray = totalLen;
  // empezar como vacío (completamente offset)
  fillPath.style.strokeDashoffset = totalLen;

  // Asegurarnos de recalcular si la ventana cambia (resize/carga)
  function updateOnResize() {
    const newLen = fillPath.getTotalLength();
    fillPath.style.strokeDasharray = newLen;
    // conservar proporción al redimensionar: forzamos una actualización de offset
    onScroll();
  }
  window.addEventListener('resize', updateOnResize);

  // función que actualiza el progreso según scroll
  function onScroll() {
    const scrollTop = window.scrollY || window.pageYOffset;
    const docHeight = Math.max(
      document.documentElement.scrollHeight,
      document.body.scrollHeight
    );
    const winHeight = window.innerHeight;
    const scrollable = Math.max(docHeight - winHeight, 1);

    // porcentaje (0..1)
    const pct = Math.min(Math.max(scrollTop / scrollable, 0), 1);

    // strokeDashoffset: total * (1 - pct) para que "se llene" de arriba a abajo
    const len = fillPath.getTotalLength();
    const offset = len * (1 - pct);
    fillPath.style.strokeDashoffset = offset;

    // mover el thumb a lo largo de la curva: getPointAtLength
    const point = fillPath.getPointAtLength(len * pct);
    // ajustar coordenadas (SVG usa su propio sistema)
    thumb.setAttribute('cx', point.x);
    thumb.setAttribute('cy', point.y);
  }

  // optimización: usar requestAnimationFrame para evitar llamadas excesivas
  let ticking = false;
  function onScrollHandler() {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        onScroll();
        ticking = false;
      });
      ticking = true;
    }
  }

  window.addEventListener('scroll', onScrollHandler, { passive: true });
  // primera llamada para setear el estado inicial
  onScroll();
});
