// Datos de la invitación. Es el ÚNICO archivo que hay que editar para cambiar textos, fechas o contacto.
// Los valores marcados con "TODO cliente" son provisionales: confírmalos con la familia antes de publicar.

// Nota: el <title>, la descripción y Open Graph de index.html no salen de aquí
// (los leen WhatsApp y Google sin ejecutar JS): si cambian nombre o fecha, edítalos también allí.

window.INVITACION = Object.freeze({
  graduando: {
    nombre: 'Juan Diego',
    apellidos: 'Rivas Silva',
    colegio: 'Colegio Elevación',
    promocion: '2026',
  },

  // Fechas en hora de Colombia (UTC-5). Formato: AAAA-MM-DDTHH:MM:00-05:00
  ceremonia: {
    inicio: '2026-12-12T16:00:00-05:00', // TODO cliente: fecha y hora reales de la ceremonia
    duracionMin: 120,
    titulo: 'Ceremonia de grado',
    lugar: 'Colegio Elevación', // TODO cliente: confirmar dónde es la ceremonia
    direccion: '', // TODO cliente: dirección de la ceremonia (si se deja vacía no se muestra "Cómo llegar")
  },

  cena: {
    inicio: '2026-12-12T19:00:00-05:00', // TODO cliente: hora real de la cena
    duracionMin: 180,
    titulo: 'Cena de celebración',
    lugar: 'Betania',
    direccion: '', // TODO cliente: dirección exacta de Betania
  },

  // Fecha límite para confirmar asistencia
  confirmarAntesDe: '2026-12-08', // TODO cliente

  // Número con indicativo de Colombia, sin "+" ni espacios. Ej.: 573001234567
  whatsapp: '57XXXXXXXXXX', // TODO cliente

  // Opcional: deja el texto vacío para ocultarlo
  vestuario: '', // TODO cliente: código de vestuario, si lo hay

  maxInvitadosPorConfirmacion: 6,

  // Música de fondo. Está DESACTIVADA mientras "archivo" esté vacío.
  // Para activarla: copia la canción (mp3) en assets/audio/ y escribe aquí su ruta.
  // Aparece un botón redondo abajo a la derecha; la música suena solo cuando el invitado lo toca.
  musica: {
    archivo: '', // TODO cliente: por ejemplo 'assets/audio/cancion.mp3'
    titulo: '', // nombre de la canción (lo leen los lectores de pantalla)
    artista: '',
    inicioSegundos: 0, // para empezar en una parte de la canción, por ejemplo el coro
    volumen: 0.6, // de 0 a 1
    repetir: true,
  },
});
