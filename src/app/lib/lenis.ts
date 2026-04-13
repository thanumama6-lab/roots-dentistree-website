import Lenis from 'lenis';

let lenis: Lenis | null = null;
let rafId: number | null = null;

export function initLenis() {
  if (typeof window === 'undefined') return null;
  if (lenis) return lenis;

  const prefersReduced =
    window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
  if (prefersReduced) return null;

  lenis = new Lenis({
    duration: 1.05,
    easing: (t: number) => 1 - Math.pow(1 - t, 3),
    smoothWheel: true,
    smoothTouch: false,
  });

  const raf = (time: number) => {
    lenis?.raf(time);
    rafId = window.requestAnimationFrame(raf);
  };
  rafId = window.requestAnimationFrame(raf);

  return lenis;
}

export function destroyLenis() {
  if (rafId != null) {
    window.cancelAnimationFrame(rafId);
    rafId = null;
  }
  lenis?.destroy();
  lenis = null;
}

