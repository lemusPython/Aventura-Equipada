// ==========================================================================
// Aventura Equipada España — Google Tag Manager + Google Analytics (GA4)
// Único archivo con los IDs de seguimiento. Si cambian los IDs en el
// futuro, solo hay que editarlos aquí, no en cada una de las páginas.
// ==========================================================================

// --- Google Tag Manager ---
(function (w, d, s, l, i) {
  w[l] = w[l] || [];
  w[l].push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
  var f = d.getElementsByTagName(s)[0],
      j = d.createElement(s),
      dl = l != 'dataLayer' ? '&l=' + l : '';
  j.async = true;
  j.src = 'https://www.googletagmanager.com/gtm.js?id=' + i + dl;
  f.parentNode.insertBefore(j, f);
})(window, document, 'script', 'dataLayer', 'GTM-KMDM2VRR');

// --- Google tag (gtag.js) / GA4 ---
(function () {
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=G-6FS7XTBNPD';
  document.head.appendChild(s);
})();

window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
gtag('js', new Date());
gtag('config', 'G-6FS7XTBNPD');
