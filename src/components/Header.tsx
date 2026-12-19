import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap, motionQuery } from './animations/motion';
import useMagnetic from './animations/useMagnetic';
import useSmoothScroll from './animations/useSmoothScroll';
import { sections } from '../sections';
import SocialLink from './SocialLink';
import styles from './Header.module.css';

const navigation = [{ id: 'home', title: 'Home' }, ...sections];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);
  const animation = useRef<gsap.core.Timeline | null>(null);
  const closing = useRef(false);
  const nextSection = useRef('');
  const menuButton = useMagnetic();
  const smoothScroll = useSmoothScroll();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: '-20% 0px -55% 0px' },
    );
    document.querySelectorAll('main section[id]').forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const hero = document.getElementById('home');
    if (!hero) return;

    const updateMenuBackground = () => {
      const bounds = hero.getBoundingClientRect();
      setScrolled(bounds.top + bounds.height / 2 <= 0);
    };

    updateMenuBackground();
    window.addEventListener('scroll', updateMenuBackground, { passive: true });
    window.addEventListener('resize', updateMenuBackground);
    return () => {
      window.removeEventListener('scroll', updateMenuBackground);
      window.removeEventListener('resize', updateMenuBackground);
    };
  }, []);

  useLayoutEffect(() => {
    const dialog = menu.current;
    if (!menuOpen || !dialog) return;

    const media = gsap.matchMedia();
    media.add(motionQuery, () => {
      const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
      timeline
        .fromTo(
          dialog.querySelector('[data-menu-backdrop]'),
          { opacity: 0 },
          { opacity: 1, duration: 0.45 },
          0,
        )
        .fromTo(
          dialog.querySelector('[data-menu-panel]'),
          { xPercent: 100 },
          { xPercent: 0, duration: 0.65 },
          0,
        )
        .fromTo(
          dialog.querySelectorAll('nav a'),
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            stagger: 0.055,
          },
          0.16,
        )
        .fromTo(
          dialog.querySelector('[data-menu-socials]'),
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.35,
          },
          0.37,
        );
      timeline.eventCallback('onReverseComplete', finishClose);
      animation.current = timeline;

      return () => {
        animation.current = null;
        if (closing.current && !window.matchMedia(motionQuery).matches) finishClose();
      };
    });
    return () => media.revert();
  }, [menuOpen]);

  function openMenu() {
    const dialog = menu.current;
    if (!dialog || dialog.open) return;

    const pageWidth = document.body.getBoundingClientRect().width;
    dialog.showModal();
    smoothScroll.current?.stop();

    // Most browsers preserve the native gutter. Compensate only if the layout widens.
    const gap = document.body.getBoundingClientRect().width - pageWidth;
    if (gap > 0) {
      document.documentElement.style.setProperty('--scroll-lock-gap', `${gap}px`);
    }
    setMenuOpen(true);
  }

  function resumeScroll() {
    smoothScroll.current?.start();
    document.documentElement.style.removeProperty('--scroll-lock-gap');
    setMenuOpen(false);
  }

  function finishClose() {
    closing.current = false;
    menu.current?.close();
    resumeScroll();

    // Navigation runs after the modal unlocks the page.
    const hash = nextSection.current;
    nextSection.current = '';
    if (!hash) return;
    if (window.location.hash === hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.location.hash = hash;
    }
  }

  function closeMenu(hash = '') {
    if (closing.current) return;
    closing.current = true;
    nextSection.current = hash;
    if (animation.current && animation.current.progress() > 0) {
      animation.current.timeScale(1.6).reverse();
    } else {
      finishClose();
    }
  }

  return (
    <header className={styles.header}>
      <a
        href="#home"
        className={`${styles.brand} ${scrolled ? styles.scrolled : ''}`}
        aria-label="AYDEV home"
      >
        <img src="/logo.svg" alt="" width="72" height="28" />
      </a>
      <button
        ref={menuButton}
        type="button"
        className={`${styles.menuToggle} ${styles.openToggle} ${scrolled ? styles.scrolled : ''}`}
        aria-label="Open navigation"
        aria-haspopup="dialog"
        aria-expanded={menuOpen}
        aria-controls="site-menu"
        onClick={openMenu}
      >
        <span className={styles.buttonVisual} data-magnetic>
          <svg width="42" height="42" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M4 9H20M4 15H20"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </span>
      </button>
      <dialog
        ref={menu}
        id="site-menu"
        className={styles.drawer}
        aria-labelledby="menu-title"
        data-lenis-prevent
        onCancel={(event) => {
          event.preventDefault();
          closeMenu();
        }}
        onClose={() => {
          if (!menu.current?.open) resumeScroll();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMenu();
        }}
      >
        <div className={styles.backdrop} data-menu-backdrop aria-hidden="true" />
        <div className={styles.panel} data-menu-panel>
          <div className={styles.panelHeader}>
            <p id="menu-title" className={styles.label}>
              Menu
            </p>
            <button
              type="button"
              className={styles.menuToggle}
              aria-label="Close navigation"
              onClick={() => closeMenu()}
              autoFocus
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M6 6L18 18M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
          <nav aria-label="Main navigation" className={styles.nav}>
            {navigation.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                aria-current={active === section.id ? 'location' : undefined}
                onClick={(event) => {
                  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
                  event.preventDefault();
                  closeMenu(`#${section.id}`);
                }}
              >
                {section.title}
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </nav>
          <div className={styles.socials} data-menu-socials>
            <p className={styles.label}>Elsewhere</p>
            <div className={styles.socialLinks}>
              <SocialLink platform="github" />
              <SocialLink platform="linkedin" />
            </div>
          </div>
        </div>
      </dialog>
    </header>
  );
}
