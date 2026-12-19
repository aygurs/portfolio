import { useEffect, useRef } from 'react';
import styles from './SiteBackground.module.css';

export default function SiteBackground() {
  const backgroundRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const background = backgroundRef.current;
    const spotlight = spotlightRef.current;
    if (!background || !spotlight) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const root = document.documentElement;
    let frame = 0;
    let x = 0;
    let y = 0;
    let radius = 240;
    let gridSize = 24;
    let gridOffsetX = 0;
    let gridOffsetY = 0;
    let running = false;

    // Measure only when the viewport changes, never during pointer movement.
    function measure() {
      const bounds = background!.getBoundingClientRect();
      const css = getComputedStyle(background!);
      radius = parseFloat(css.getPropertyValue('--spotlight-size'));
      gridSize = parseFloat(css.getPropertyValue('--grid-size'));
      gridOffsetX = (bounds.width / 2 - gridSize / 2) % gridSize;
      gridOffsetY = (bounds.height / 2 - gridSize / 2) % gridSize;
      reset();
    }

    function renderSpotlight() {
      frame = 0;
      if (!running || !pointer.matches) return;
      const left = x - radius;
      const top = y - radius;

      // Move a bounded layer rather than recalculating a full-screen mask.
      spotlight!.style.transform = `translate3d(${left}px, ${top}px, 0)`;
      // Keep the bright dots aligned with the stationary background grid.
      spotlight!.style.setProperty('--grid-x', `${(gridOffsetX - left) % gridSize}px`);
      spotlight!.style.setProperty('--grid-y', `${(gridOffsetY - top) % gridSize}px`);
      background!.classList.add(styles.active);
    }

    function move(event: PointerEvent) {
      if (!running || !pointer.matches || event.pointerType === 'touch') return;
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(renderSpotlight);
    }

    function reset() {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      background!.classList.remove(styles.active);
    }

    function updatePlayback() {
      running = !document.hidden && !motion.matches;
      background!.classList.toggle(styles.running, running);
      if (!running || !pointer.matches) reset();
    }

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(background);
    measure();
    updatePlayback();
    root.addEventListener('pointermove', move, { passive: true });
    root.addEventListener('pointerleave', reset);
    window.addEventListener('blur', reset);
    document.addEventListener('visibilitychange', updatePlayback);
    motion.addEventListener('change', updatePlayback);
    pointer.addEventListener('change', updatePlayback);

    return () => {
      resizeObserver.disconnect();
      reset();
      root.removeEventListener('pointermove', move);
      root.removeEventListener('pointerleave', reset);
      window.removeEventListener('blur', reset);
      document.removeEventListener('visibilitychange', updatePlayback);
      motion.removeEventListener('change', updatePlayback);
      pointer.removeEventListener('change', updatePlayback);
    };
  }, []);

  return (
    <div ref={backgroundRef} className={styles.background} aria-hidden="true">
      <div className={styles.ambient} />
      <div className={styles.grid} />
      <div ref={spotlightRef} className={styles.spotlight} />
    </div>
  );
}
