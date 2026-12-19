import { useLayoutEffect, useRef } from 'react';
import { gsap, motionQuery } from './motion';

export function useEntrance(stagger = 0) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;

    const media = gsap.matchMedia();
    media.add(motionQuery, () => {
      gsap.fromTo(
        element.children,
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: 'power3.out',
          stagger,
          scrollTrigger: {
            trigger: element,
            start: 'top 85%',
            end: 'bottom top',
            toggleActions: 'restart reset restart reset',
          },
        },
      );
    });

    return () => media.revert();
  }, [stagger]);

  return ref;
}
