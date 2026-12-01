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

  // Mensaje del pergamino, en voz de Juan Diego. Cada texto entre comillas es un párrafo.
  mensaje: {
    parrafos: [
      'Del birrete azul del preescolar a la estola de la promoción 2026 pasaron muchas mañanas de uniforme, tareas a última hora y amigos que se volvieron familia.',
      'Nada de eso lo hice solo. Cada uno de ustedes estuvo ahí: llevándome al colegio, preguntándome cómo me fue y celebrando conmigo cada paso.',
      'Por eso quiero que este día también sea suyo. Me haría muy feliz verte en mi grado.',
    ], // Aprobado por Juan Diego
    firma: 'Juan Diego',
  },

  // Fechas en hora de Colombia (UTC-5). Formato: AAAA-MM-DDTHH:MM:00-05:00
  ceremonia: {
    inicio: '2026-12-04T13:00:00-05:00', // viernes 4 de diciembre, 1:00 p. m.
    duracionMin: 120,
    titulo: 'Ceremonia de grado',
    lugar: 'Teatro I.E. Normal Superior San Carlos',
    direccion: '', // Actualización futura: con la dirección aparece el botón "Cómo llegar"
  },

  recepcion: {
    // Si se deja vacía, la página dice "Al terminar" y el calendario la agenda
    // justo cuando termina la ceremonia.
    inicio: '2026-12-04T18:00:00-05:00', // viernes 4 de diciembre, 6:00 p. m.
    duracionMin: 180,
    titulo: 'Recepción',
    lugar: 'Restaurante Betania',
    barrio: 'La Inmaculada',
    direccion: '', // Actualización futura: con la dirección aparece el botón "Cómo llegar"
  },

  // Fecha límite para confirmar asistencia
  confirmarAntesDe: '2026-12-03', // TODO cliente: confirmar (supuesto: el día antes del grado)

  // Número con indicativo de Colombia, sin "+" ni espacios. Ej.: 573001234567
  whatsapp: '573113653010',

  // Opcional: deja el texto vacío para ocultarlo
  vestuario: '', // TODO cliente: código de vestuario, si lo hay

  maxInvitadosPorConfirmacion: 6,

  // Música de fondo. Si "archivo" se deja vacío, el botón no aparece.
  // Aparece un botón redondo abajo a la derecha; la música suena solo cuando el invitado lo toca.
  // Grabación de dominio público (CC0) de Kimiko Ishizaka, tomada de Wikimedia Commons:
  // https://commons.wikimedia.org/wiki/File:Kimiko_Ishizaka_-_Bach_-_Well-Tempered_Clavier,_Book_1_-_01_Prelude_No._1_in_C_major,_BWV_846.ogg
  musica: {
    archivo: 'assets/audio/preludio-bach.mp3',
    titulo: 'Preludio n.º 1 en do mayor', // lo leen los lectores de pantalla
    artista: 'Johann Sebastian Bach',
    inicioSegundos: 0, // para empezar en una parte de la canción, por ejemplo el coro
    volumen: 0.6, // de 0 a 1
    repetir: true,
  },
});
