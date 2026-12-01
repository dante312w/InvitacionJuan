// Música de fondo. No hace nada mientras `musica.archivo` esté vacío en config.js.
//
// Arranque: al cargar, la página intenta sonar de inmediato. Los navegadores casi siempre lo
// bloquean hasta que el visitante interactúa, así que en ese caso la canción arranca con el
// primer toque, clic o tecla en cualquier parte de la página (deslizar para bajar no cuenta:
// los navegadores no lo consideran una interacción). El botón flotante sirve para pausar o
// reanudar; si el visitante la pausa, no vuelve a sonar sola.
(() => {
  'use strict';

  const M = window.INVITACION?.musica;
  if (!M || !M.archivo) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const volumenFinal = Math.min(1, Math.max(0, M.volumen ?? 0.6));
  const nombreCancion = [M.titulo, M.artista].filter(Boolean).join(', de ');

  const audio = new Audio();
  audio.src = M.archivo;
  audio.preload = 'auto';
  audio.loop = M.repetir !== false;

  const boton = document.createElement('button');
  boton.type = 'button';
  boton.className = 'musica';
  boton.innerHTML = `
    <svg class="musica__nota" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M9 18V5l11-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="17" cy="16" r="3" />
    </svg>
    <span class="musica__barras" aria-hidden="true"><i></i><i></i><i></i></span>`;
  document.body.append(boton);

  const etiquetar = (sonando) => {
    const texto = sonando ? 'Pausar la música' : 'Poner música';
    boton.setAttribute('aria-label', nombreCancion ? `${texto}: ${nombreCancion}` : texto);
    boton.title = texto;
    boton.setAttribute('aria-pressed', String(sonando));
    boton.classList.toggle('is-sonando', sonando);
  };
  etiquetar(false);

  // Sube o baja el volumen poco a poco (iOS ignora el volumen y simplemente suena o se pausa)
  let fundido = 0;
  const fundir = (hasta, alTerminar) => {
    cancelAnimationFrame(fundido);
    const desde = audio.volume;
    const duracion = reduceMotion ? 0 : 1200;
    let inicio = 0;
    const paso = (ahora) => {
      inicio ||= ahora;
      const t = duracion ? Math.min((ahora - inicio) / duracion, 1) : 1;
      audio.volume = desde + (hasta - desde) * t;
      if (t < 1) fundido = requestAnimationFrame(paso);
      else alTerminar?.();
    };
    fundido = requestAnimationFrame(paso);
  };

  let primeraVez = true;
  let pausadaPorVisitante = false;

  // Devuelve true si la música quedó sonando
  const reproducir = async () => {
    if (!audio.paused) return true;
    if (primeraVez && M.inicioSegundos) audio.currentTime = M.inicioSegundos;
    audio.volume = 0;
    try {
      await audio.play();
      primeraVez = false;
      etiquetar(true);
      fundir(volumenFinal);
      return true;
    } catch (error) {
      // Otro intento (por ejemplo, un toque del visitante) pudo haberla arrancado mientras tanto
      if (!audio.paused) return true;
      etiquetar(false);
      // NotAllowedError = el navegador espera una interacción; no es una falla
      if (error?.name !== 'NotAllowedError') boton.title = 'No se pudo reproducir la canción';
      return false;
    }
  };
  const pausar = () => {
    etiquetar(false);
    fundir(0, () => audio.pause());
  };

  boton.addEventListener('click', () => {
    if (audio.paused) {
      pausadaPorVisitante = false;
      reproducir();
    } else {
      pausadaPorVisitante = true;
      pausar();
    }
  });

  // ---------- Arranque desde el inicio ----------
  const EVENTOS = ['pointerup', 'touchend', 'click', 'keydown'];
  const quitarEscuchas = () =>
    EVENTOS.forEach((tipo) => document.removeEventListener(tipo, alPrimerToque, true));

  async function alPrimerToque(evento) {
    // El botón de música maneja sus propios toques
    if (boton.contains(evento.target)) {
      quitarEscuchas();
      return;
    }
    if (pausadaPorVisitante) {
      quitarEscuchas();
      return;
    }
    if (await reproducir()) quitarEscuchas();
  }

  EVENTOS.forEach((tipo) =>
    document.addEventListener(tipo, alPrimerToque, { capture: true, passive: true }),
  );

  // Primer intento: sonar apenas carga la página (funciona si el navegador lo permite)
  reproducir().then((sono) => {
    if (sono) quitarEscuchas();
  });

  // Si el visitante cambia de pestaña la música se pausa, y vuelve cuando regresa
  let pausadaPorPestana = false;
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && !audio.paused) {
      pausadaPorPestana = true;
      audio.pause();
    } else if (!document.hidden && pausadaPorPestana) {
      pausadaPorPestana = false;
      audio.play().catch(() => etiquetar(false));
    }
  });

  audio.addEventListener('error', () => {
    etiquetar(false);
    boton.title = 'No se encontró la canción';
  });
})();
