import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from './motion';
import 'lenis/dist/lenis.css';
import { useMotion } from './MotionContext';

export default function useSmoothScroll() {
  const scroll = useRef<Lenis | null>(null);
  const { motionEnabled } = useMotion();

  useEffect(() => {
    if (!motionEnabled) return;

    function updateFrame(time: number) {
      scroll.current?.raf(time * 1000);
    }

    function destroyScrolling() {
      gsap.ticker.remove(updateFrame);
      scroll.current?.destroy();
      scroll.current = null;
    }

    function updateScrolling() {
      destroyScrolling();

      const lenis = new Lenis({
        autoRaf: false,
        lerp: 0.1,
        smoothWheel: true,
        syncTouch: false,
      });

      scroll.current = lenis;
      lenis.on('scroll', () => ScrollTrigger.update());

      if (document.querySelector('dialog[open]')) lenis.stop();
      gsap.ticker.lagSmoothing(0);
      gsap.ticker.add(updateFrame, false, true);
    }

    // Preserve native anchor URLs, focus and scroll padding.
    function resetForAnchor(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest('a[href^="#"]');
      if (link) scroll.current?.reset();
    }

    updateScrolling();
    window.addEventListener('click', resetForAnchor);

    return () => {
      window.removeEventListener('click', resetForAnchor);
      destroyScrolling();
    };
  }, [motionEnabled]);

  return scroll;
}
