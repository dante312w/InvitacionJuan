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
});
