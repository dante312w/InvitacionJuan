# Invitación de grado de Juan Diego Rivas Silva

## Descripción

Landing de una sola página para invitar al grado de bachiller (promoción 2026, Colegio Elevación) de Juan Diego Rivas Silva y a la recepción en el restaurante Betania. Los invitados ven los detalles, confirman por WhatsApp y guardan la fecha en su calendario.

### Dirección de diseño: "Toda una vida en una foto"

- **Portada:** foto de Juan Diego con un velo azul toga y su nombre en letra manuscrita (Great Vibes), como el rótulo de su foto de preescolar. En escritorio la foto va a la derecha y el nombre a la izquierda.
- **Idea central:** un comparador que se arrastra sobre la foto y pasa del Juan Diego de preescolar (toga y birrete azules) al bachiller de hoy.
- **Pergamino:** un mensaje de Juan Diego en un pergamino azul con doble filete dorado, como su estola. Empieza enrollado y se abre al tocarlo.
- **Tipografías:** Great Vibes solo para el nombre y la firma, Libre Caslon Text para títulos, horas y el mensaje (con un aire de diploma), y Figtree para el texto. Se eligieron por sus trazos firmes: las anteriores (Bodoni Moda y Pinyon Script) tenían líneas tan finas que se veían borrosas en pantallas comunes.
- **Paleta:** sale de las fotos. Gris azulado frío `#eef0f3`, tinta azul noche `#1c2a4a`, azul toga `#24408e`, dorado de estola `#c9a24a` y mostaza del preescolar `#e3b24e` como fondo del comparador.
- **Movimiento:** al cargar, la portada aparece con un fundido suave. Cuando el comparador entra en pantalla, su línea se mece una vez para mostrar que se puede mover (si el invitado ya lo tocó, no). Con `prefers-reduced-motion` no se mueve nada.

## Supuestos (validar con la familia)

- Se puede confirmar asistencia hasta el 3 de diciembre de 2026, el día antes del grado.
- Por defecto, una sola confirmación cubre hasta 6 personas.

## Datos confirmados

- Ceremonia: viernes 4 de diciembre de 2026, 1:00 p. m., Teatro I.E. Normal Superior San Carlos.
- Recepción: viernes 4 de diciembre de 2026, 6:00 p. m., restaurante Betania, barrio La Inmaculada.
- Confirmaciones al WhatsApp 311 365 3010.
- Mensaje del pergamino aprobado por Juan Diego.

## Actualizaciones futuras

- **Botón "Cómo llegar"**: ya está programado, pero oculto. Para activarlo, escribe la dirección del teatro en `ceremonia.direccion` y la de Betania en `recepcion.direccion`, dentro de `js/config.js`. El botón aparece solo y abre Google Maps.

## Pendiente del cliente

En `js/config.js`, cada dato pendiente está marcado con `TODO cliente`:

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
js/musica.js          Botón de música de fondo
assets/images/        Fotos optimizadas, imagen para compartir (og.jpg) e ícono
assets/audio/         Música de fondo (preludio de Bach, dominio público)
```

## Música de fondo

La familia dejó la música a nuestra elección. Suena el **Preludio n.º 1 en do mayor, BWV 846** de Johann Sebastian Bach, al piano, tocado por Kimiko Ishizaka.

- **Licencia:** la grabación está en el dominio público (CC0 1.0). Ishizaka la donó en su proyecto *Open Well-Tempered Clavier*. Se puede publicar sin pagar ni dar crédito. Fuente: [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Kimiko_Ishizaka_-_Bach_-_Well-Tempered_Clavier,_Book_1_-_01_Prelude_No._1_in_C_major,_BWV_846.ogg).
- **Archivo:** `assets/audio/preludio-bach.mp3`, MP3 de 128 kbps, 2,5 MB y 2 min 41 s.
  - Se convirtió desde el original OGG.
  - Se quitaron los silencios del principio y del final y se igualó el volumen.
  - Se le agregó una entrada y una salida suaves para que la repetición no se note.

**Cuándo suena:**

- Al abrir la página, intenta sonar de inmediato. Algunos navegadores de computador lo permiten.
- Casi todos, y siempre los celulares (también el iPhone), bloquean el sonido hasta que la persona interactúa. Es una regla de los navegadores que ninguna página puede saltarse. En ese caso la música arranca con el **primer toque, clic o tecla en cualquier parte** de la invitación.
- Deslizar para bajar no cuenta como toque, porque los navegadores no lo consideran una interacción.
- El botón redondo de abajo a la derecha sirve para pausarla o reanudarla. Si el invitado la pausa, no vuelve a sonar sola.
- La música se pausa si el invitado cambia de pestaña y vuelve cuando regresa.

**Para cambiar la canción:**

1. Copia el MP3 en `assets/audio/`. Conviene que pese menos de 4 MB para que cargue rápido en el celular.
2. En `js/config.js`, dentro de `musica`, cambia `archivo`, `titulo` y `artista`.
3. Opcional: `inicioSegundos` hace que empiece en una parte de la canción y `volumen` (de 0 a 1) ajusta el volumen.
4. Confirma que tienen permiso para usar la canción nueva en una página pública.

Para quitar la música, deja `archivo` vacío.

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

Las fechas se escriben en hora de Colombia, por ejemplo `2026-12-04T13:00:00-05:00`. La página muestra los formatos en español ("viernes, 4 de diciembre de 2026", "1:00 p. m.") y la cuenta regresiva.

## Despliegue

Es un sitio estático, así que sirve en Netlify, Vercel, Cloudflare Pages o GitHub Pages: se publica la carpeta tal cual, sin build. Después de publicar:

1. Actualiza `og:image` en `index.html` con la URL absoluta (por ejemplo `https://<dominio>/assets/images/og.jpg`). WhatsApp necesita la URL completa para mostrar la vista previa.
2. Comparte el enlace por WhatsApp y comprueba que salga la imagen.

## Seguridad

- No hay backend, formularios que guarden datos ni claves.
- La confirmación solo abre WhatsApp con un mensaje ya escrito. El nombre se codifica con `encodeURIComponent` y nunca se inserta como HTML.
- Los enlaces externos abren con `rel="noopener"`.
