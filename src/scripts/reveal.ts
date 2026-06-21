/**
 * reveal.ts
 * Activa las animaciones de entrada cuando los bloques de contenido
 * y los titulares ("word reveal") entran en el viewport.
 */

export function setupReveal(): void {
  const revealEls = document.querySelectorAll<HTMLElement>('.reveal, .word-reveal');
  if (!revealEls.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    revealEls.forEach((el) => el.setAttribute('data-in', 'true'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.setAttribute('data-in', 'true');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2, rootMargin: '0px 0px -8% 0px' }
  );

  revealEls.forEach((el) => observer.observe(el));
}

/**
 * Envuelve cada palabra de un titular en un <span> para animarlas
 * individualmente. Se llama antes de setupReveal().
 */
export function splitWords(selector: string): void {
  document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
    const words = el.textContent?.trim().split(/\s+/) ?? [];
    el.innerHTML = words
      .map((word, i) => `<span style="transition-delay:${i * 70}ms">${word}</span>`)
      .join(' ');
    el.classList.add('word-reveal');
  });
}
