import { useLayoutEffect, useRef, useState } from 'react';
import { gsap, motionQuery } from './animations/motion';
import styles from './LoadingScreen.module.css';

const sessionKey = 'aydev-intro-seen';

const greetings = [
  { text: 'Hello', language: 'en', duration: 0.42 },
  { text: 'Merhaba', language: 'tr', duration: 0.15 },
  { text: 'Vanakkam', language: 'ta-Latn', duration: 0.15 },
  { text: 'Hola', language: 'es', duration: 0.15 },
  { text: 'aydev', language: 'en', duration: 0.5 },
];

function shouldShowIntro() {
  if (!window.matchMedia(motionQuery).matches) return false;

  // Don't interrupt someone following a link to a specific section.
  if (window.location.hash && window.location.hash !== '#home') return false;
  if (window.scrollY > 0) return false;

  try {
    return sessionStorage.getItem(sessionKey) !== 'true';
  } catch {
    // The intro still works when browser storage is unavailable.
    return true;
  }
}

export default function LoadingScreen() {
  const [visible, setVisible] = useState(shouldShowIntro);
  const overlay = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const element = overlay.current;
    if (!visible || !element) return;

    const words = element.querySelectorAll('[data-greeting]');
    const motion = window.matchMedia(motionQuery);
    const timeline = gsap.timeline({ paused: true });
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      timeline.kill();
      // Hide immediately if the visitor wants to interact with the page.
      element.hidden = true;
      try {
        sessionStorage.setItem(sessionKey, 'true');
      } catch {
        // Storage is optional for this decorative animation.
      }
      setVisible(false);
    };

    // Fade in the first greeting, then let it settle before the quicker changes.
    const fadeDelay = 0.5;
    const fadeDuration = 0.6;
    gsap.set(words, { opacity: 0 });
    timeline.fromTo(
      words[0],
      { opacity: 0 },
      { opacity: 1, duration: fadeDuration, ease: 'sine.inOut' },
      fadeDelay,
    );

    let time = fadeDelay + fadeDuration + greetings[0].duration;

    // Switch the remaining greetings instantly rather than fading each one.
    greetings.slice(1).forEach((greeting, index) => {
      timeline.set(words[index], { opacity: 0 }, time);
      timeline.set(words[index + 1], { opacity: 1 }, time);
      time += greeting.duration;
    });

    timeline.to(
      element,
      {
        yPercent: -110,
        borderBottomLeftRadius: '50% 16%',
        borderBottomRightRadius: '50% 16%',
        duration: 0.65,
        ease: 'power3.inOut',
        onComplete: finish,
      },
      time,
    );

    // Let visitors skip the intro instead of locking their scrolling or focus.
    function onMotionChange() {
      if (!motion.matches) finish();
    }

    const events = ['pointerdown', 'keydown', 'focusin', 'wheel', 'touchstart', 'scroll'];
    events.forEach((event) => window.addEventListener(event, finish, { passive: true }));
    motion.addEventListener('change', onMotionChange);

    if (motion.matches) timeline.play();
    else finish();

    return () => {
      timeline.kill();
      events.forEach((event) => window.removeEventListener(event, finish));
      motion.removeEventListener('change', onMotionChange);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div ref={overlay} className={styles.overlay} aria-hidden="true">
      <div className={styles.greetings}>
        {greetings.map((greeting) => (
          <span
            key={greeting.text}
            lang={greeting.language}
            className={styles.word}
            data-greeting
          >
            {greeting.text}<span className={styles.dot}>.</span>
          </span>
        ))}
      </div>
    </div>
  );
}
