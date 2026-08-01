// ==========================================================================
// Aventura Equipada España — Cargador de Componentes
// Inyecta componentes/header.html y componentes/footer.html en cada página
// ==========================================================================

(function () {

  function marcarEnlaceActivo() {
    var paginaActual = window.location.pathname.split('/').pop() || 'index.html';
    var enlaces = document.querySelectorAll('#navbarNav .nav-link[data-nav-key]');
    enlaces.forEach(function (enlace) {
      if (enlace.getAttribute('data-nav-key') === paginaActual) {
        enlace.classList.add('active');
        enlace.setAttribute('aria-current', 'page');
      }
    });
  }

  function inicializarBotonScrollToTop() {
    // Delegación de eventos: funciona aunque el botón se inyecte después
    // de que main.js se haya ejecutado.
    window.addEventListener('scroll', function () {
      var boton = document.getElementById('scrollToTop');
      if (!boton) return;
      if (window.scrollY > 300) {
        boton.classList.add('show');
      } else {
        boton.classList.remove('show');
      }
    });

    document.addEventListener('click', function (e) {
      var boton = e.target.closest('#scrollToTop');
      if (boton) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }

  function cargarComponente(url, selector, callback) {
    var contenedor = document.querySelector(selector);
    if (!contenedor) {
      console.warn('No se encontró el contenedor "' + selector + '" para cargar ' + url);
      return;
    }
    fetch(url)
      .then(function (respuesta) {
        if (!respuesta.ok) {
          throw new Error('HTTP ' + respuesta.status + ' al cargar ' + url);
        }
        return respuesta.text();
      })
      .then(function (html) {
        contenedor.innerHTML = html;
        if (typeof callback === 'function') callback();
      })
      .catch(function (error) {
        console.error('❌ Error cargando componente:', error);
      });
  }

  function iniciar() {
    cargarComponente('componentes/header.html', '#header-placeholder', marcarEnlaceActivo);
    cargarComponente('componentes/footer.html', '#footer-placeholder', function () {
      document.dispatchEvent(new CustomEvent('componentes:footer-listo'));
    });
    inicializarBotonScrollToTop();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar);
  } else {
    iniciar();
  }

})();
