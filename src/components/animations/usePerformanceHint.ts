import { useEffect, useRef, useState } from 'react';
import { useMotion } from './MotionContext';

const dismissalKey = 'aydev-performance-hint-dismissed';
const sampleDuration = 2000;
const slowFrameThreshold = 25;
const slowFrameRatio = 0.15;
const scrollIdleDelay = 200;

function wasDismissed() {
  try {
    return localStorage.getItem(dismissalKey) === 'true';
  } catch {
    return false;
  }
}

export default function usePerformanceHint(menuOpen: boolean) {
  const { motionEnabled } = useMotion();
  const [dismissed, setDismissed] = useState(wasDismissed);
  const [suggested, setSuggested] = useState(false);
  const checked = useRef(false);

  useEffect(() => {
    if (!motionEnabled || menuOpen || dismissed || checked.current) return;

    let frame = 0;
    let previousFrame: number | null = null;
    let lastScroll = 0;
    let elapsed = 0;
    let totalFrames = 0;
    let slowFrames = 0;

    function stopSampling() {
      cancelAnimationFrame(frame);
      frame = 0;
      previousFrame = null;
    }

    function sample(timestamp: number) {
      frame = 0;

      // Only measure active scrolling in a visible tab.
      if (document.hidden || performance.now() - lastScroll > scrollIdleDelay) {
        previousFrame = null;
        return;
      }

      if (previousFrame !== null) {
        const duration = timestamp - previousFrame;
        elapsed += duration;
        totalFrames++;
        if (duration > slowFrameThreshold) slowFrames++;
      }
      previousFrame = timestamp;

      // Accumulate a short sample across scrolling bursts, then stop for this visit.
      if (elapsed >= sampleDuration && totalFrames >= 10) {
        checked.current = true;
        setSuggested(slowFrames / totalFrames >= slowFrameRatio);
        cleanup();
        return;
      }

      frame = requestAnimationFrame(sample);
    }

    function onScroll() {
      if (document.hidden || document.querySelector('[data-intro-screen]:not([hidden])')) return;

      lastScroll = performance.now();
      if (!frame) frame = requestAnimationFrame(sample);
    }

    function cleanup() {
      stopSampling();
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', stopSampling);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', stopSampling);
    return cleanup;
  }, [motionEnabled, menuOpen, dismissed]);

  function dismissHint() {
    setDismissed(true);
    try {
      localStorage.setItem(dismissalKey, 'true');
    } catch {
      // The hint stays dismissed for this visit even without storage.
    }
  }

  return {
    showHint: motionEnabled && !menuOpen && suggested && !dismissed,
    dismissHint,
  };
}
