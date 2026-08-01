# Auditoría de SEO, Buenas Prácticas y Accesibilidad
**Aventura Equipada España — 19 de julio de 2026**

Auditoría de las 52 páginas reales del sitio (más `404.html`). Todo lo marcado como "Corregido" ya está aplicado en este ZIP. Todo lo marcado como "Pendiente" queda documentado para que decidas si abordarlo más adelante.

---

## 🟢 SEO

| Hallazgo | Estado | Detalle |
|---|---|---|
| Meta descriptions | ✅ Ya estaba bien | 53/53 páginas, longitud correcta, todas únicas |
| Títulos únicos | ✅ Ya estaba bien | Sin duplicados |
| Títulos >60 caracteres | ✅ Corregido | 13 títulos acortados (ninguno supera ya los 60) |
| Un solo H1 por página | ✅ Ya estaba bien | 53/53 páginas |
| Texto alternativo en imágenes | ✅ Ya estaba bien | 656/656 imágenes |
| Open Graph (Facebook/WhatsApp/LinkedIn) | ✅ Corregido | Añadido a las 53 páginas |
| Twitter Card | ✅ Corregido | Añadido a las 53 páginas |
| Etiqueta canonical | ✅ Corregido | Añadida a las 53 páginas |
| Sitemap.xml | ✅ Corregido | Antes solo listaba 7 de 52 páginas (86% ausente). Ahora las 52 |
| Datos estructurados (schema.org) | ✅ Corregido | `Organization` + `WebSite` en 52 páginas; `Person` ya existía en quienes-somos.html |
| robots.txt | ✅ Ya estaba bien | Correcto, referencia el sitemap |
| Enlazado interno (hubs → subcategorías) | ✅ Ya corregido en una sesión anterior | — |

**Pendiente / mejora futura:** datos estructurados de tipo `Product` (precio, disponibilidad) por cada uno de los 883 productos individuales — esto habilita "rich snippets" con precio en Google, pero requiere mantener datos de precio/moneda/disponibilidad actualizados producto a producto, así que lo dejo fuera de un arreglo automático para no crear información desactualizada con el tiempo.

---

## 🟡 Accesibilidad (WCAG 2.1 AA)

| Hallazgo | Estado | Detalle |
|---|---|---|
| Contraste de color (7 combinaciones principales) | ✅ Ya estaba bien | Todas pasan AA (ratio ≥ 4.5) |
| Contraste del badge del hero | ✅ Corregido | 4.19 → 4.69 (bajé la opacidad de fondo de .20 a .15) |
| Jerarquía de encabezados | ✅ Corregido en su mayoría | 666 títulos `h5→h4` para no saltar niveles. Mantuve el tamaño visual idéntico vía CSS |
| Foco de teclado eliminado (`outline:none`) | ✅ Corregido | Encontrado en el botón "volver arriba"; sustituido por un foco visible en todo el sitio |
| Enlace "Saltar al contenido" | ✅ Corregido | Añadido en las 53 páginas, probado con teclado (Tab) |
| ARIA en el modal de cookies | ✅ Corregido | `role="dialog"`, `aria-modal`, `aria-labelledby`; notificaciones con `aria-live` |
| Enlaces "Ver Precio" indistinguibles para lector de pantalla | ✅ Corregido | 883 enlaces con `aria-label` describiendo el producto exacto |
| Cabeceras de tabla sin `scope` | ✅ Corregido | 294 celdas `<th>` |
| `target="_blank"` sin `rel="noopener"` | ✅ Ya estaba bien | 0 casos |
| Checkboxes del modal de cookies sin `<label>` | ✅ Ya estaba bien | Correctamente anidados |
| Atributo `lang` | ✅ Ya estaba bien | `lang="es"` presente |

**Pendiente / limitación conocida:** en cada página de producto, el bloque de tarjetas queda como H2 → H4 directamente (salta el H3) porque ese H2 no tenía ningún H3 intermedio antes de los productos. El salto grave (H2/H3 → H5, saltando dos niveles) **ya no existe en ningún sitio del site** — queda solo este salto de un nivel, que es un problema mucho más leve y no bloqueante para la mayoría de lectores de pantalla. Arreglarlo del todo requeriría reestructurar el orden de encabezados página a página, algo que no me pareció seguro automatizar sin revisar cada plantilla a mano.

---

## 🔵 Buenas prácticas

| Hallazgo | Estado | Detalle |
|---|---|---|
| HTTPS forzado + GZIP | ✅ Ya estaba bien | Configurado en `.htaccess` |
| Cabeceras de seguridad básicas | ✅ Ya estaba bien | `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` |
| Permissions-Policy | ✅ Corregido | Añadida |
| HSTS | ⚠️ Añadida pero comentada (desactivada) | Ver nota de seguridad abajo |
| `loading="lazy"` en imágenes | ✅ Corregido | 655/656 imágenes (la primera de cada página queda `eager` a propósito, por rendimiento de carga inicial) |
| Favicon | ✅ Ya corregido en sesión anterior | — |
| Ancho/alto explícitos en `<img>` | ⚠️ Parcial | La altura ya estaba fijada por CSS inline en todas las imágenes (mitiga la mayor parte del salto de layout), pero formalmente falta el atributo `width`. Lo dejo anotado como mejora menor |

**Nota de seguridad sobre HSTS:** la dejé añadida en el `.htaccess` pero comentada (inactiva), con una nota explicando por qué. HSTS le ordena al navegador "usa siempre HTTPS con este dominio durante 6 meses, pase lo que pase" — si se activa antes de que el SSL gratuito de tu hosting esté funcionando de forma estable, un fallo de certificado podría dejar el sitio inaccesible para cualquiera que ya lo haya visitado. Actívala tú mismo cuando confirmes que el HTTPS lleva un tiempo funcionando sin problemas.

---

## Verificación de integridad realizada

- Las 53 páginas pasan un parser HTML estricto: **0 etiquetas mal cerradas**
- `css/style.css`: llaves balanceadas (101 = 101)
- `main.js` y `script_cookies_aventura.js`: sintaxis válida (`node --check`)
- **0 enlaces internos rotos**
- `sitemap.xml`: XML válido, 52 URLs
- Todos los bloques `schema.org` (JSON-LD): JSON válido, 0 errores
- **0 IDs duplicados** en ninguna página
- Probado con navegador real (Playwright): el enlace "saltar al contenido" se hace visible correctamente al navegar con teclado

---

## Puntuación final: **9 / 10**

Se corrigieron todos los problemas graves y la mayoría de los moderados que encontré: ausencia casi total de Open Graph/canonical/sitemap completo (SEO), saltos graves de encabezados y foco de teclado invisible (accesibilidad), y carga de imágenes sin optimizar (rendimiento). Ninguna corrección rompió nada existente — verificado automáticamente arriba.

No es un 10 porque quedan tres cosas deliberadamente sin tocar, todas de bajo impacto o que requieren una decisión tuya:
1. El salto de un solo nivel de encabezado (H2→H4) en el grid de productos de cada página — leve, no bloqueante.
2. Datos estructurados `Product` por artículo — de alto valor para SEO pero de alto mantenimiento, mejor decidido por ti.
3. HSTS activada — dejada lista pero apagada hasta que confirmes que tu SSL es estable.
