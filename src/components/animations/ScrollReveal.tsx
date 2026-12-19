import { useLayoutEffect, useRef } from 'react';
import { gsap } from './motion';
import { useMotion } from './MotionContext';
import styles from './ScrollReveal.module.css';

export default function ScrollReveal({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { motionEnabled } = useMotion();

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element || !motionEnabled) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        element.children,
        { color: '#7890aa' },
        {
          color: getComputedStyle(element).color,
          ease: 'none',
          duration: 0.2,
          stagger: 0.2,
          scrollTrigger: {
            trigger: element,
            start: 'top 86%',
            end: 'bottom 30%',
            scrub: true,
          },
        },
      );
    });

    return () => context.revert();
  }, [text, motionEnabled]);

  return (
    <p className={styles.text} ref={ref}>
      {text.split(' ').map((word, index) => (
        <span key={index}>{word} </span>
      ))}
    </p>
  );
}
