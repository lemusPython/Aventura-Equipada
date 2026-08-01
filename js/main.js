// ==========================================================================
// Aventura Equipada España — Script principal del sitio
// ==========================================================================

document.addEventListener('DOMContentLoaded', function () {
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 700,
      once: true
    });
  }
});

// Recalcula las posiciones de disparo de AOS cuando TODO ha terminado de
// cargar (fuentes web, iconos, imágenes). Sin esto, si algo asíncrono
// cambia la altura de la página después del cálculo inicial, los
// elementos con data-aos que están más abajo pueden quedarse en
// opacity:0 para siempre porque AOS nunca vuelve a comprobar su posición.
window.addEventListener('load', function () {
  if (typeof AOS !== 'undefined') {
    AOS.refresh();
  }
});

// ==========================================================================
// Parallax sutil del hero (.hero-premium / .hero-category), inspirado en
// leonardo.ai. Se desactiva por completo si el usuario tiene activado
// "reducir movimiento" en su sistema (accesibilidad, WCAG 2.3.3).
// ==========================================================================
(function () {
  var prefiereMenosMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefiereMenosMovimiento) return;

  var heroes = document.querySelectorAll('.hero-premium, .hero-category');
  if (!heroes.length) return;

  var actualizando = false;

  function actualizarParallax() {
    heroes.forEach(function (hero) {
      var rect = hero.getBoundingClientRect();
      // Solo anima si el hero está cerca de la zona visible (ahorra cálculo)
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      var desplazamiento = Math.min(window.scrollY * 0.15, 60);
      hero.style.transform = 'translateY(' + desplazamiento + 'px)';
    });
    actualizando = false;
  }

  window.addEventListener('scroll', function () {
    if (!actualizando) {
      window.requestAnimationFrame(actualizarParallax);
      actualizando = true;
    }
  }, { passive: true });
})();
