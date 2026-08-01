// ==========================================================================
// Aventura Equipada España — Efectos GSAP (progresivos, no rompen nada si
// GSAP no carga o si el navegador prefiere movimiento reducido)
// ==========================================================================

document.addEventListener('DOMContentLoaded', function () {
  var prefiereMenosMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (typeof gsap === 'undefined') return;
  if (typeof ScrollTrigger !== 'undefined') gsap.registerPlugin(ScrollTrigger);

  // ------------------------------------------------------------------------
  // 1. Entrada escalonada del hero (badge, título, texto, botones)
  //    Se ejecuta una sola vez al cargar la página, no al hacer scroll.
  // ------------------------------------------------------------------------
  var heroes = document.querySelectorAll('.hero-premium, .hero-category');
  heroes.forEach(function (hero) {
    var elementos = hero.querySelectorAll(
      '.badge, h1, p.lead, .d-flex.flex-column, .d-flex.flex-sm-row'
    );
    if (!elementos.length) return;

    if (prefiereMenosMovimiento) {
      // Sin movimiento: mostrar directamente, sin animar.
      elementos.forEach(function (el) { el.style.opacity = 1; });
      return;
    }

    gsap.set(elementos, { opacity: 0, y: 24 });
    gsap.to(elementos, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
      stagger: 0.12,
      delay: 0.1
    });
  });

  if (prefiereMenosMovimiento) return;

  // ------------------------------------------------------------------------
  // 2. Contador ascendente de estadísticas (.counter-stat), solo si existen
  //    en la página (por ahora, únicamente en index.html).
  // ------------------------------------------------------------------------
  var contadores = document.querySelectorAll('.counter-stat');
  if (contadores.length && typeof ScrollTrigger !== 'undefined') {
    contadores.forEach(function (el) {
      var destino = parseFloat(el.getAttribute('data-count-to'));
      var sufijo = el.getAttribute('data-suffix') || '';
      var decimales = parseInt(el.getAttribute('data-decimals') || '1', 10);
      if (isNaN(destino)) return;

      var contador = { valor: 0 };
      ScrollTrigger.create({
        trigger: el,
        start: 'top 85%',
        once: true,
        onEnter: function () {
          gsap.to(contador, {
            valor: destino,
            duration: 1.6,
            ease: 'power2.out',
            onUpdate: function () {
              el.textContent = contador.valor.toFixed(decimales) + sufijo;
            },
            onComplete: function () {
              el.textContent = destino.toFixed(decimales) + sufijo;
            }
          });
        }
      });
    });
  }
});
