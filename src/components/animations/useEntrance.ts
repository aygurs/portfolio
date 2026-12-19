import { useLayoutEffect, useRef } from 'react';
import { gsap } from './motion';
import { useMotion } from './MotionContext';

export function useEntrance(stagger = 0) {
  const ref = useRef<HTMLDivElement>(null);
  const { motionEnabled } = useMotion();
  const hasRevealed = useRef(false);
  const hasBeenDisabled = useRef(false);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (!motionEnabled) {
      hasBeenDisabled.current = true;
      return;
    }

    // Don't hide content the visitor has already been able to read.
    if (hasRevealed.current || (
      hasBeenDisabled.current && element.getBoundingClientRect().top < window.innerHeight
    )) {
      hasRevealed.current = true;
      return;
    }

    const context = gsap.context(() => {
      gsap.fromTo(
        element.children,
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: 'power3.out',
          stagger,
          onComplete: () => { hasRevealed.current = true; },
          scrollTrigger: {
            trigger: element,
            start: 'top 85%',
            once: true,
          },
        },
      );
    });

    return () => context.revert();
  }, [stagger, motionEnabled]);

  return ref;
}
