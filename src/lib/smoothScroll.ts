// Rolagem animada para os botões: em vez de "teleportar", a página desce
// rápido e suave até a seção. Vale para todo window.scrollTo({ behavior: "smooth" })
// da página, então nenhum botão precisa ser alterado.
// Leve: só roda durante o clique (requestAnimationFrame) e para se a pessoa tocar na tela.

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

let frame = 0;

export const animateScrollTo = (targetY: number) => {
  cancelAnimationFrame(frame);
  const startY = window.scrollY;
  const maxY = document.documentElement.scrollHeight - window.innerHeight;
  const endY = Math.max(0, Math.min(targetY, maxY));
  const distance = endY - startY;
  if (Math.abs(distance) < 2) return;

  // 0,6 s para perto, até 1,2 s para longe
  const duration = Math.min(1200, 600 + Math.abs(distance) * 0.12);
  const start = performance.now();

  const stop = () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("wheel", stop);
    window.removeEventListener("touchstart", stop);
  };
  window.addEventListener("wheel", stop, { passive: true, once: true });
  window.addEventListener("touchstart", stop, { passive: true, once: true });

  const step = (now: number) => {
    const t = Math.min(1, (now - start) / duration);
    nativeScrollTo(0, startY + distance * ease(t));
    if (t < 1) frame = requestAnimationFrame(step);
    else stop();
  };
  frame = requestAnimationFrame(step);
};

const nativeScrollTo = window.scrollTo.bind(window) as (x: number, y: number) => void;

export const installSmoothScroll = () => {
  const original = window.scrollTo.bind(window);
  window.scrollTo = ((a?: ScrollToOptions | number, b?: number) => {
    if (typeof a === "object" && a !== null && a.behavior === "smooth" && typeof a.top === "number") {
      animateScrollTo(a.top);
      return;
    }
    return original(a, b);
  }) as typeof window.scrollTo;
};
