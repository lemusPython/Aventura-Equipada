/**
 * Carrusel de Ofertas Infinito y Continuo
 */
document.addEventListener("DOMContentLoaded", () => {
  const wrapper = document.querySelector(".deals-wrapper");
  if (!wrapper) return;

  // Duplicar el contenido interno para crear el efecto de bucle infinito e invisible
  const originalContent = wrapper.innerHTML;
  wrapper.innerHTML = originalContent + originalContent;

  let speed = 2; // <--- VELOCIDAD DUPLICADA AQUÍ (Antes estaba en 1)
  let activeScroll = true;

  // Función de desplazamiento continuo
  function autoScroll() {
    if (activeScroll) {
      wrapper.scrollLeft += speed;
      
      // Si ha desplazado la mitad del ancho total, reinicia a 0 sin que se note
      if (wrapper.scrollLeft >= wrapper.scrollWidth / 2) {
        wrapper.scrollLeft = 0;
      }
    }
    requestAnimationFrame(autoScroll);
  }

  // Iniciar el scroll automático
  requestAnimationFrame(autoScroll);

  // Detener el movimiento cuando el usuario pasa el ratón por encima
  wrapper.addEventListener("mouseenter", () => {
    activeScroll = false;
  });

  // Reanudar el movimiento cuando el usuario quita el ratón
  wrapper.addEventListener("mouseleave", () => {
    activeScroll = true;
  });
});
