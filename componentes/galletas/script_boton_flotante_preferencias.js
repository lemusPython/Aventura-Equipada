// ==========================================================================
// Aventura Equipada España — Botón flotante de preferencias de cookies
// ==========================================================================

(function () {
  const floatingBtn = document.createElement('button');
  floatingBtn.className = 'cookie-floating-btn';
  floatingBtn.setAttribute('aria-label', 'Configurar preferencias de cookies');
  floatingBtn.setAttribute('title', 'Preferencias de cookies');
  floatingBtn.innerHTML = '🍪';
  floatingBtn.style.cssText = `
    position: fixed;
    bottom: 20px;
    left: 20px;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: var(--cookie-accent, #2e7d32);
    color: white;
    border: none;
    cursor: pointer;
    z-index: 1000;
    display: none;
    align-items: center;
    justify-content: center;
    font-size: 22px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    transition: transform 0.2s ease;
  `;

  floatingBtn.onmouseenter = () => { floatingBtn.style.transform = 'scale(1.1)'; };
  floatingBtn.onmouseleave = () => { floatingBtn.style.transform = 'scale(1)'; };
  floatingBtn.onclick = () => {
    if (window.cookieManagerAventura) window.cookieManagerAventura.showModal();
  };

  document.body.appendChild(floatingBtn);

  function mostrarBotonFlotante() {
    floatingBtn.style.display = 'flex';
  }

  document.addEventListener('DOMContentLoaded', () => {
    const consent = document.cookie.split('; ').find(row => row.startsWith('cookie_consent_aventura='));
    if (consent) mostrarBotonFlotante();
  });
})();
