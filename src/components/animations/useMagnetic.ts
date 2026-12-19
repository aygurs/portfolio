import { useEffect, useRef } from 'react';
import { gsap, pointerQuery } from './motion';
import { useMotion } from './MotionContext';

export default function useMagnetic<T extends HTMLElement = HTMLButtonElement>() {
  const ref = useRef<T>(null);
  const { motionEnabled } = useMotion();

  useEffect(() => {
    const button = ref.current;
    const visual = button?.querySelector('[data-magnetic]');
    if (!button || !visual || !motionEnabled) return;

    const media = gsap.matchMedia();
    media.add(pointerQuery, () => {
      const xTo = gsap.quickTo(visual, 'x', { duration: 0.35, ease: 'power3.out' });
      const yTo = gsap.quickTo(visual, 'y', { duration: 0.35, ease: 'power3.out' });

      function move(event: PointerEvent) {
        const bounds = button!.getBoundingClientRect();
        xTo((event.clientX - bounds.left - bounds.width / 2) * 0.3);
        yTo((event.clientY - bounds.top - bounds.height / 2) * 0.3);
      }

      function reset() {
        xTo(0);
        yTo(0);
      }
      button.addEventListener('pointermove', move);
      button.addEventListener('pointerleave', reset);
      button.addEventListener('blur', reset);
      button.addEventListener('click', reset);
      return () => {
        button.removeEventListener('pointermove', move);
        button.removeEventListener('pointerleave', reset);
        button.removeEventListener('blur', reset);
        button.removeEventListener('click', reset);
      };
    });

    return () => media.revert();
  }, [motionEnabled]);

  return ref;
}
