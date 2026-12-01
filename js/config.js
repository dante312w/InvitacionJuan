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
    inicio: '2026-12-04T13:00:00-05:00', // viernes 4 de diciembre, 1:00 p. m.
    duracionMin: 120,
    titulo: 'Ceremonia de grado',
    lugar: 'Teatro I.E. Normal Superior San Carlos',
    direccion: '', // Actualización futura: con la dirección aparece el botón "Cómo llegar"
  },

  recepcion: {
    // Si se deja vacía, la página dice "Al terminar la ceremonia" y el calendario
    // la agenda justo cuando termina la ceremonia.
    inicio: '', // TODO cliente: hora de la recepción, si tiene una fija
    duracionMin: 180,
    titulo: 'Recepción',
    lugar: 'Restaurante Betania',
    direccion: '', // Actualización futura: con la dirección aparece el botón "Cómo llegar"
  },

  // Fecha límite para confirmar asistencia
  confirmarAntesDe: '2026-12-03', // TODO cliente: confirmar (supuesto: el día antes del grado)

  // Número con indicativo de Colombia, sin "+" ni espacios. Ej.: 573001234567
  whatsapp: '573113653010',

  // Opcional: deja el texto vacío para ocultarlo
  vestuario: '', // TODO cliente: código de vestuario, si lo hay

  maxInvitadosPorConfirmacion: 6,
});
