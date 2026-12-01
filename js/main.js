// Interacciones de la invitación: rellena los datos desde config.js, mueve el comparador,
// arma el mensaje de WhatsApp y genera el archivo de calendario.
(() => {
  'use strict';

  const D = window.INVITACION;
  if (!D) return;

  const ZONA = 'America/Bogota';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const fmt = (opciones) => new Intl.DateTimeFormat('es-CO', { timeZone: ZONA, ...opciones });
  const fechaLarga = fmt({ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const fechaCorta = fmt({ day: 'numeric', month: 'long', year: 'numeric' });
  const diaSemana = fmt({ weekday: 'long' });
  const hora = fmt({ hour: 'numeric', minute: '2-digit', hour12: true });

  const inicioCeremonia = new Date(D.ceremonia.inicio);
  const finCeremonia = new Date(inicioCeremonia.getTime() + D.ceremonia.duracionMin * 60_000);
  // Sin hora fija, la recepción empieza cuando termina la ceremonia
  const recepcionConHora = Boolean(D.recepcion.inicio);
  const inicioRecepcion = recepcionConHora ? new Date(D.recepcion.inicio) : finCeremonia;
  const limite = new Date(`${D.confirmarAntesDe}T12:00:00-05:00`);

  const mapa = (direccion) =>
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(direccion)}`;

  // ---------- Rellenar textos ----------
  const campos = {
    nombre: D.graduando.nombre,
    apellidos: D.graduando.apellidos,
    promocion: D.graduando.promocion,
    colegio: D.graduando.colegio,
    fechaCorta: fechaCorta.format(inicioCeremonia),
    // Espacios que no se cortan para que "viernes 4 de" no quede partido en dos líneas
    fechaConDia: `${diaSemana.format(inicioCeremonia)} ${fechaCorta.format(inicioCeremonia)}`.replace(
      /^(\S+) (\d+) (de)/,
      '$1 $2 $3',
    ),
    fechaLarga: fechaLarga.format(inicioCeremonia),
    fechaLimite: fechaCorta.format(limite),
    horaCeremonia: hora.format(inicioCeremonia),
    horaRecepcion: recepcionConHora ? hora.format(inicioRecepcion) : 'Al terminar',
    tituloCeremonia: D.ceremonia.titulo,
    lugarCeremonia: D.ceremonia.lugar,
    tituloRecepcion: D.recepcion.titulo,
    lugarRecepcion: [D.recepcion.lugar, D.recepcion.barrio && `barrio ${D.recepcion.barrio}`]
      .filter(Boolean)
      .join(', '),
    barrioRecepcion: D.recepcion.barrio ? `Barrio ${D.recepcion.barrio}` : '',
    direccionRecepcion: D.recepcion.direccion,
    vestuario: D.vestuario,
    cuentaRegresiva: textoCuenta(inicioCeremonia),
    firma: D.mensaje?.firma,
  };

  document.querySelectorAll('[data-campo]').forEach((el) => {
    const valor = campos[el.dataset.campo];
    if (valor === undefined) return;
    el.textContent = valor;
    el.hidden = !valor;
  });

  const enlaces = {
    mapaCeremonia: D.ceremonia.direccion && mapa(D.ceremonia.direccion),
    mapaRecepcion: D.recepcion.direccion && mapa(D.recepcion.direccion),
  };
  document.querySelectorAll('[data-enlace]').forEach((el) => {
    const url = enlaces[el.dataset.enlace];
    if (url) el.href = url;
    el.hidden = !url;
  });

  // Días que faltan, contando por fecha de calendario en Colombia
  function textoCuenta(fecha) {
    const diaColombia = (d) => {
      const [a, m, dia] = new Intl.DateTimeFormat('en-CA', { timeZone: ZONA })
        .format(d)
        .split('-')
        .map(Number);
      return Date.UTC(a, m - 1, dia);
    };
    const dias = Math.round((diaColombia(fecha) - diaColombia(new Date())) / 86_400_000);
    if (dias < 0) return '';
    if (dias === 0) return '¡Es hoy!';
    if (dias === 1) return 'Es mañana.';
    return `Faltan ${dias} días.`;
  }

  // ---------- Comparador ----------
  const comparador = document.querySelector('.comparador');
  const control = comparador?.querySelector('.comparador__control');

  if (comparador && control) {
    const pintar = (valor) => {
      comparador.style.setProperty('--pos', `${valor}%`);
      control.setAttribute(
        'aria-valuetext',
        valor > 95 ? 'Solo preescolar' : valor < 5 ? 'Solo bachiller' : `${Math.round(valor)} % preescolar`,
      );
    };

    let intro = 0;
    let tocado = false;
    const detenerIntro = () => {
      tocado = true;
      cancelAnimationFrame(intro);
    };

    // Teclado y lector de pantalla
    control.addEventListener('input', () => {
      detenerIntro();
      pintar(Number(control.value));
    });

    // Mouse y dedo: se arrastra desde cualquier punto de la foto
    const desdePuntero = (evento) => {
      const caja = comparador.getBoundingClientRect();
      const valor = Math.min(100, Math.max(0, ((evento.clientX - caja.left) / caja.width) * 100));
      control.value = String(Math.round(valor));
      pintar(valor);
    };
    comparador.addEventListener('pointerdown', (evento) => {
      detenerIntro();
      comparador.setPointerCapture(evento.pointerId);
      comparador.classList.add('is-arrastrando');
      desdePuntero(evento);
    });
    comparador.addEventListener('pointermove', (evento) => {
      if (comparador.hasPointerCapture(evento.pointerId)) desdePuntero(evento);
    });
    const soltar = () => comparador.classList.remove('is-arrastrando');
    comparador.addEventListener('pointerup', soltar);
    comparador.addEventListener('pointercancel', soltar);

    pintar(Number(control.value));

    // Un solo gesto cuando la foto aparece en pantalla: la línea se mece para mostrar
    // que se puede mover. Si el visitante ya la tocó, no se mueve sola.
    if (!reduceMotion && 'IntersectionObserver' in window) {
      const puntos = [50, 76, 28, 50];
      const duracion = 2200;
      let inicio = 0;
      const suave = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
      const paso = (ahora) => {
        inicio ||= ahora;
        const t = Math.min((ahora - inicio) / duracion, 1);
        const tramo = Math.min(Math.floor(t * 3), 2);
        const local = suave(t * 3 - tramo);
        const valor = puntos[tramo] + (puntos[tramo + 1] - puntos[tramo]) * local;
        control.value = String(Math.round(valor));
        pintar(valor);
        if (t < 1) intro = requestAnimationFrame(paso);
      };
      const observador = new IntersectionObserver(
        (entradas) => {
          if (!entradas.some((e) => e.isIntersecting)) return;
          observador.disconnect();
          setTimeout(() => {
            if (!tocado) intro = requestAnimationFrame(paso);
          }, 500);
        },
        { threshold: 0.6 },
      );
      observador.observe(comparador);
    }
  }

  // ---------- Pergamino ----------
  const contenedorMensaje = document.querySelector('[data-mensaje]');
  const parrafos = D.mensaje?.parrafos?.filter(Boolean) ?? [];
  if (contenedorMensaje && parrafos.length) {
    contenedorMensaje.replaceChildren(
      ...parrafos.map((texto) => {
        const p = document.createElement('p');
        p.textContent = texto;
        return p;
      }),
    );
  }

  // Sin JavaScript el pergamino se ve abierto; con JavaScript empieza enrollado y se abre al tocarlo.
  const pergamino = document.querySelector('[data-pergamino]');
  if (pergamino) {
    const boton = pergamino.querySelector('.pergamino__boton');
    const hoja = pergamino.querySelector('.pergamino__hoja');
    const fijar = (abierto) => {
      pergamino.classList.toggle('is-enrollado', !abierto);
      hoja.inert = !abierto;
      boton.setAttribute('aria-expanded', String(abierto));
      boton.textContent = abierto ? 'Enrollar el pergamino' : 'Abrir el pergamino';
    };
    fijar(false);
    boton.hidden = false;
    boton.addEventListener('click', () => {
      fijar(pergamino.classList.contains('is-enrollado'));
    });
  }

  // ---------- Confirmación por WhatsApp ----------
  const form = document.querySelector('.rsvp');
  if (form) {
    const nombre = form.querySelector('#rsvp-nombre');
    const error = form.querySelector('#rsvp-error');
    const salida = form.querySelector('.contador__valor');
    let cantidad = 1;
    const max = D.maxInvitadosPorConfirmacion || 6;

    const botonesPaso = form.querySelectorAll('[data-paso]');
    const actualizarContador = () => {
      salida.value = String(cantidad);
      botonesPaso.forEach((b) => {
        b.disabled = Number(b.dataset.paso) < 0 ? cantidad <= 1 : cantidad >= max;
      });
    };
    botonesPaso.forEach((boton) => {
      boton.addEventListener('click', () => {
        cantidad = Math.min(max, Math.max(1, cantidad + Number(boton.dataset.paso)));
        actualizarContador();
      });
    });
    actualizarContador();

    const limpiarError = () => {
      error.textContent = '';
      nombre.removeAttribute('aria-invalid');
    };
    nombre.addEventListener('input', limpiarError);

    form.addEventListener('submit', (evento) => {
      evento.preventDefault();
      const quien = nombre.value.trim();
      if (quien.length < 2) {
        error.textContent = `Escribe tu nombre para que ${D.graduando.nombre} sepa quién confirma.`;
        nombre.setAttribute('aria-invalid', 'true');
        nombre.focus();
        return;
      }
      limpiarError();
      const personas = cantidad === 1 ? 'Voy yo.' : `Vamos ${cantidad} personas.`;
      const mensaje = `Hola, soy ${quien}. Confirmo que voy al grado de ${D.graduando.nombre}. ${personas}`;
      const numero = String(D.whatsapp).replace(/\D/g, '');
      const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
      // Si el navegador bloquea la pestaña nueva, abre WhatsApp en la misma.
      // (Con la opción 'noopener' window.open siempre devuelve null, por eso se corta a mano.)
      const pestana = window.open(url, '_blank');
      if (pestana) pestana.opener = null;
      else window.location.href = url;
    });
  }

  // ---------- Archivo de calendario (.ics) ----------
  const botonCalendario = document.querySelector('[data-accion="calendario"]');
  botonCalendario?.addEventListener('click', () => {
    const utc = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const escapar = (t) =>
      String(t).replace(/([,;\\])/g, '\\$1').replace(/\r?\n|\r/g, '\\n');
    const evento = (id, titulo, inicio, minutos, lugar) => [
      'BEGIN:VEVENT',
      `UID:${id}-${utc(inicio)}@grado-juan-diego`,
      `DTSTAMP:${utc(new Date())}`,
      `DTSTART:${utc(inicio)}`,
      `DTEND:${utc(new Date(inicio.getTime() + minutos * 60_000))}`,
      `SUMMARY:${escapar(titulo)}`,
      `LOCATION:${escapar(lugar)}`,
      'END:VEVENT',
    ];
    const nombre = D.graduando.nombre;
    const lineas = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//BWL & SOFT//Invitacion de grado//ES',
      'CALSCALE:GREGORIAN',
      ...evento(
        'ceremonia',
        `${D.ceremonia.titulo} de ${nombre}`,
        inicioCeremonia,
        D.ceremonia.duracionMin,
        [D.ceremonia.lugar, D.ceremonia.direccion].filter(Boolean).join(', '),
      ),
      ...evento(
        'recepcion',
        `${D.recepcion.titulo} del grado de ${nombre}`,
        inicioRecepcion,
        D.recepcion.duracionMin,
        [D.recepcion.lugar, D.recepcion.barrio && `barrio ${D.recepcion.barrio}`, D.recepcion.direccion]
          .filter(Boolean)
          .join(', '),
      ),
      'END:VCALENDAR',
    ];
    const blob = new Blob([lineas.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'grado-juan-diego.ics';
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });
})();
