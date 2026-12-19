import { useEffect, useRef, useState } from 'react';
import styles from './NameMarquee.module.css';
import { useMotion } from './animations/MotionContext';

export default function NameMarquee() {
  const { motionEnabled } = useMotion();
  const [visible, setVisible] = useState(true);
  const track = useRef<HTMLDivElement>(null);
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = container.current;
    if (!element || !motionEnabled) return;

    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
    });

    observer.observe(element);
    return () => observer.disconnect();
  }, [motionEnabled]);

  useEffect(() => {
    if (!motionEnabled) return;

    let lastScroll = window.scrollY;
    let direction = 1;

    function handleScroll() {
      const currentScroll = window.scrollY;
      const change = currentScroll - lastScroll;
      lastScroll = currentScroll;
      if (Math.abs(change) < 1) return;

      const nextDirection = change > 0 ? 1 : -1;
      if (nextDirection === direction) return;

      const animation = track.current?.getAnimations()[0];
      if (!animation) return;

      // Move to an equivalent point in the loop before reversing.
      if (nextDirection < 0 && typeof animation.currentTime === 'number') {
        const duration = animation.effect?.getComputedTiming().duration;
        if (typeof duration === 'number' && duration > 0 && animation.currentTime < duration) {
          animation.currentTime += duration * 1000;
        }
      }

      animation.updatePlaybackRate(nextDirection);
      direction = nextDirection;
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [motionEnabled]);

  return (
    <div ref={container} className={styles.marquee}>
      <div
        ref={track}
        className={`${styles.track} ${!visible ? styles.paused : ''}`}
        aria-hidden="true"
      >
        {[0, 1].map((group) => (
          <div className={styles.group} key={group}>
            {[0, 1, 2].map((index) => (
              <span key={index}>
                Aydin Gursoy<span className="accent">.</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
