# Invitación de grado de Juan Diego Rivas Silva

## Descripción

Landing de una sola página para invitar al grado de bachiller (promoción 2026, Colegio Elevación) de Juan Diego Rivas Silva y a la recepción en el restaurante Betania. Los invitados ven los detalles, confirman por WhatsApp y guardan la fecha en su calendario.

### Dirección de diseño: "Toda una vida en una foto"

- **Idea central:** un comparador que se arrastra sobre la foto y pasa del Juan Diego de preescolar (toga y birrete azules) al bachiller de hoy. Es el único elemento llamativo de la página.
- **Tipografías:** Bodoni Moda para nombre, títulos y horas (con un aire de diploma), y Figtree para el texto.
- **Paleta:** sale de las fotos. Gris azulado frío `#eef0f3`, tinta azul noche `#1c2a4a`, azul toga `#24408e`, dorado de estola `#c9a24a` y mostaza del preescolar `#e3b24e` como fondo del comparador.
- **Movimiento:** solo hay un gesto automático: al cargar, la línea del comparador se mece una vez para mostrar que se puede mover. Con `prefers-reduced-motion` no se mueve.

## Supuestos (validar con la familia)

- La recepción en Betania empieza al terminar la ceremonia (se calcula 2 horas de ceremonia para el calendario).
- Se puede confirmar asistencia hasta el 3 de diciembre, el día antes del grado.
- Por defecto, una sola confirmación cubre hasta 6 personas.

## Datos confirmados

- Ceremonia: viernes 4 de diciembre de 2026, 1:00 p. m., Teatro I.E. Normal Superior San Carlos.
- Recepción: restaurante Betania.
- Confirmaciones al WhatsApp 311 365 3010.

## Actualizaciones futuras

- **Botón "Cómo llegar"**: ya está programado, pero oculto. Para activarlo, escribe la dirección del teatro en `ceremonia.direccion` y la de Betania en `recepcion.direccion`, dentro de `js/config.js`. El botón aparece solo y abre Google Maps.

## Pendiente del cliente

En `js/config.js`, cada dato pendiente está marcado con `TODO cliente`:

- [ ] Hora de la recepción, si tiene una fija
- [ ] Fecha límite para confirmar
- [ ] Código de vestuario (opcional)

## Stack

HTML, CSS y JavaScript sin dependencias ni paso de build. Las fuentes se cargan desde Google Fonts. Las imágenes están en WebP.

## Requisitos

- Cualquier navegador moderno.
- Para verla en local: Python 3 (o cualquier servidor estático).

## Instalación y cómo correr

```powershell
python -m http.server 5173
```

Luego abre http://localhost:5173. En Claude Code también se puede previsualizar con `.claude/launch.json` (configuración `web`).

## Variables de entorno

No usa ninguna. No hay backend ni secretos.

## Scripts

No hay scripts de npm. La página se sirve tal cual.

## Estructura

```
index.html            Estructura de la página y metadatos (SEO, Open Graph)
css/reset.css         Reset base
css/style.css         Tokens de diseño (:root) y estilos
js/config.js          ÚNICO archivo de datos: nombres, fechas, lugares, WhatsApp
js/main.js            Relleno de datos, comparador, confirmación por WhatsApp y archivo .ics
assets/images/        Fotos optimizadas, imagen para compartir (og.jpg) e ícono
```

## Personalización

| Qué cambiar | Dónde |
|---|---|
| Fechas, horas, lugares, direcciones, WhatsApp, vestuario, fecha límite | `js/config.js` |
| Título y descripción al compartir el enlace | `<head>` de `index.html` |
| Frases del encabezado y de las secciones | `index.html` |
| Colores y tipografías | Variables `:root` en `css/style.css` |
| Fotos | `assets/images/` (mismo nombre y tamaño: comparador 900×1250) |

Las fechas se escriben en hora de Colombia, por ejemplo `2026-12-04T13:00:00-05:00`. La página muestra los formatos en español ("viernes, 4 de diciembre", "1:00 p. m.") y la cuenta regresiva.

## Despliegue

Es un sitio estático, así que sirve en Netlify, Vercel, Cloudflare Pages o GitHub Pages: se publica la carpeta tal cual, sin build. Después de publicar:

1. Actualiza `og:image` en `index.html` con la URL absoluta (por ejemplo `https://<dominio>/assets/images/og.jpg`). WhatsApp necesita la URL completa para mostrar la vista previa.
2. Comparte el enlace por WhatsApp y comprueba que salga la imagen.

## Seguridad

- No hay backend, formularios que guarden datos ni claves.
- La confirmación solo abre WhatsApp con un mensaje ya escrito. El nombre se codifica con `encodeURIComponent` y nunca se inserta como HTML.
- Los enlaces externos abren con `rel="noopener"`.
