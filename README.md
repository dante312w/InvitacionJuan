# Invitación de grado de Juan Diego Rivas Silva

## Descripción

Landing de una sola página para invitar al grado de bachiller (promoción 2026, Colegio Elevación) de Juan Diego Rivas Silva y a la recepción en el restaurante Betania. Los invitados ven los detalles, confirman por WhatsApp y guardan la fecha en su calendario.

### Dirección de diseño: "Toda una vida en una foto"

- **Portada:** foto de Juan Diego con un velo azul toga y su nombre en letra manuscrita (Pinyon Script), como el rótulo de su foto de preescolar. En escritorio la foto va a la derecha y el nombre a la izquierda.
- **Idea central:** un comparador que se arrastra sobre la foto y pasa del Juan Diego de preescolar (toga y birrete azules) al bachiller de hoy.
- **Pergamino:** un mensaje de Juan Diego en un pergamino azul con doble filete dorado, como su estola. Empieza enrollado y se abre al tocarlo.
- **Tipografías:** Pinyon Script solo para el nombre y la firma, Bodoni Moda para títulos, horas y el mensaje (con un aire de diploma), y Figtree para el texto.
- **Paleta:** sale de las fotos. Gris azulado frío `#eef0f3`, tinta azul noche `#1c2a4a`, azul toga `#24408e`, dorado de estola `#c9a24a` y mostaza del preescolar `#e3b24e` como fondo del comparador.
- **Movimiento:** al cargar, la portada aparece con un fundido suave. Cuando el comparador entra en pantalla, su línea se mece una vez para mostrar que se puede mover (si el invitado ya lo tocó, no). Con `prefers-reduced-motion` no se mueve nada.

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
- [ ] Aprobar o cambiar el mensaje del pergamino (lo redactamos nosotros, en voz de Juan Diego)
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
js/musica.js          Botón de música de fondo (inactivo si no hay canción en config.js)
assets/images/        Fotos optimizadas, imagen para compartir (og.jpg) e ícono
assets/audio/         Canción de fondo (vacía por ahora)
```

## Música de fondo (desactivada)

La página ya trae un reproductor. Mientras no se elija la canción, no se ve ni suena nada.

Para activarlo:

1. Copia la canción en `assets/audio/` en formato MP3, por ejemplo `assets/audio/cancion.mp3`. Para que cargue rápido en el celular, conviene que pese menos de 4 MB (128 kbps alcanza).
2. En `js/config.js`, dentro de `musica`, escribe la ruta en `archivo` y, si quieres, `titulo` y `artista`.
3. Opcional: con `inicioSegundos` empieza en el coro, y con `volumen` (de 0 a 1) ajustas el volumen.

Al activarlo aparece un botón redondo abajo a la derecha. Los navegadores no dejan que una página suene sola, así que la música empieza cuando el invitado toca el botón. Se pausa si cambia de pestaña y vuelve al regresar.

Antes de publicar, confirma que tienen permiso para usar la canción en una página pública.

## Personalización

| Qué cambiar | Dónde |
|---|---|
| Fechas, horas, lugares, direcciones, WhatsApp, vestuario, fecha límite | `js/config.js` |
| Título y descripción al compartir el enlace | `<head>` de `index.html` |
| Mensaje del pergamino y su firma | `mensaje` en `js/config.js` |
| Frases del encabezado y de las secciones | `index.html` |
| Colores y tipografías | Variables `:root` en `css/style.css` |
| Música de fondo | `musica` en `js/config.js` y el archivo en `assets/audio/` |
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
