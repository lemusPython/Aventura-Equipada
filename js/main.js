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

// ==========================================================================
// Barra de progreso de scroll horizontal para tablas comparativas.
// Se ve siempre (a diferencia de la barra nativa, que iOS oculta), y
// se rellena de color según lo que el usuario ha deslizado la tabla.
// ==========================================================================
document.addEventListener('DOMContentLoaded', function () {
  var contenedores = document.querySelectorAll('.table-responsive');

  contenedores.forEach(function (contenedor) {
    // Solo hace falta la barra si de verdad hay contenido oculto que deslizar
    if (contenedor.scrollWidth <= contenedor.clientWidth + 5) return;

    var pista = document.createElement('div');
    pista.className = 'scroll-progress-track';
    var relleno = document.createElement('div');
    relleno.className = 'scroll-progress-fill';
    pista.appendChild(relleno);
    contenedor.insertAdjacentElement('afterend', pista);

    function actualizarBarra() {
      var maximo = contenedor.scrollWidth - contenedor.clientWidth;
      var progreso = maximo > 0 ? (contenedor.scrollLeft / maximo) * 100 : 100;
      relleno.style.width = progreso + '%';
    }

    contenedor.addEventListener('scroll', actualizarBarra, { passive: true });
    actualizarBarra();

    // Si la ventana cambia de tamaño (ej. rotar el móvil), recalcular si sigue haciendo falta
    window.addEventListener('resize', function () {
      pista.style.display = contenedor.scrollWidth > contenedor.clientWidth + 5 ? 'block' : 'none';
      actualizarBarra();
    });
  });
});
