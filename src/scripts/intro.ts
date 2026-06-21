/**
 * intro.ts
 * Controla la pantalla previa ("portada") de cada landing:
 * - bloquea el scroll hasta que la persona decide entrar
 * - al entrar, intenta reproducir el audio de fondo y revela el contenido
 * - gestiona el botón flotante para pausar / reanudar la música
 */

export function setupIntro(): void {
  const intro = document.querySelector<HTMLElement>('[data-intro]');
  const enterBtn = document.querySelector<HTMLButtonElement>('[data-intro-enter]');
  const audio = document.querySelector<HTMLAudioElement>('[data-bg-audio]');
  const toggle = document.querySelector<HTMLButtonElement>('[data-audio-toggle]');
  const body = document.body;

  if (!intro || !enterBtn) return;

  let hasEntered = false;

  const enter = (): void => {
    if (hasEntered) return;
    hasEntered = true;

    intro.setAttribute('data-closed', 'true');
    body.classList.remove('pre-entry');

    if (audio) {
      audio.volume = 0.55;
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // El navegador bloqueó el autoplay incluso tras el gesto del usuario.
          // Se deja silenciosamente para que la persona use el control flotante.
        });
      }
    }

    if (toggle) {
      toggle.setAttribute('data-visible', 'true');
      toggle.setAttribute('data-playing', 'true');
    }

    window.dispatchEvent(new CustomEvent('homenaje:entered'));
  };

  enterBtn.addEventListener('click', enter);

  // Permite entrar también con teclado (Enter / Espacio) por accesibilidad,
  // y evita que un scroll accidental quede "atascado".
  enterBtn.addEventListener('keyup', (event: KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') enter();
  });

  if (toggle && audio) {
    toggle.addEventListener('click', () => {
      if (audio.paused) {
        audio.play().catch(() => undefined);
        toggle.setAttribute('data-playing', 'true');
      } else {
        audio.pause();
        toggle.setAttribute('data-playing', 'false');
      }
    });
  }
}
