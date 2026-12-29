import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

/** Space kept above anchor targets so the sticky navbar doesn't cover them. */
export const NAV_SCROLL_OFFSET = 96;

let lenis: Lenis | null = null;

/**
 * Returns the shared smooth-scroll instance, creating it on first use.
 * Returns null on the server and for visitors who prefer reduced motion,
 * who keep the browser's native scrolling.
 */
export function getLenis(): Lenis | null {
  if (lenis) return lenis;
  if (typeof window === 'undefined') return null;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return null;
  }

  lenis = new Lenis({
    autoRaf: true,
    lerp: 0.1,
    wheelMultiplier: 1,
    // Touch devices keep their native momentum scrolling.
    syncTouch: false,
  });
  return lenis;
}

export function scrollToTop() {
  const instance = getLenis();
  if (instance) {
    instance.scrollTo(0, { immediate: true, force: true });
  } else {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }
}

export function scrollToElement(target: Element) {
  const instance = getLenis();
  if (instance) {
    instance.scrollTo(target as HTMLElement, {
      offset: -NAV_SCROLL_OFFSET,
      duration: 1.1,
    });
  } else {
    target.scrollIntoView({ behavior: 'smooth' });
  }
}

export function lockScroll() {
  const instance = getLenis();
  if (instance) instance.stop();
  else document.documentElement.style.overflow = 'hidden';
}

export function unlockScroll() {
  const instance = getLenis();
  if (instance) instance.start();
  else document.documentElement.style.overflow = '';
}
