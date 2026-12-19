import { useEffect, useState } from 'react';
import { contact } from '../data/contact';
import SocialLink from './SocialLink';
import VisitorCounter from './VisitorCounter';
import styles from './Footer.module.css';

const clockFormat = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/London',
  hour: 'numeric',
  minute: '2-digit',
  hour12: true,
  timeZoneName: 'short',
});

export default function Footer() {
  const [time, setTime] = useState(() => clockFormat.format(new Date()));
  const [copyStatus, setCopyStatus] = useState('');
  useEffect(() => {
    const timer = window.setInterval(() => setTime(clockFormat.format(new Date())), 15000);
    return () => window.clearInterval(timer);
  }, []);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopyStatus('Copied');
    } catch {
      setCopyStatus('Could not copy. Select the address to copy it manually.');
    }
  }
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <nav aria-label="Footer navigation" className={styles.links}>
            <div>
              <h2>Work</h2>
              <a href="#projects">Projects</a>
              <a href="#experience">Experience</a>
            </div>
            <div>
              <h2>Site</h2>
              <a href="#about">About</a>
              <a href="#journal">Journal</a>
              <a href="#contact">Contact</a>
            </div>
            <div>
              <h2>Social</h2>
              <SocialLink platform="github" />
              <SocialLink platform="linkedin" />
            </div>
          </nav>
          <div className={styles.details}>
            <div>
              <h2>Local time</h2>
              <p>{time}</p>
            </div>
            <div>
              <h2>Email</h2>
              <div className={styles.email}>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  title="Copy email address"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                  >
                    <rect x="8" y="8" width="12" height="12" rx="2" />
                    <path d="M16 8V4H4v12h4" />
                  </svg>
                </button>
              </div>
              <p className={styles.feedback} role="status">
                {copyStatus}
              </p>
            </div>
          </div>
        </div>
        <div className={styles.bottom}>
          <div className={styles.copyright}>
            <p>© {new Date().getFullYear()} Aydin Gursoy</p>
            <VisitorCounter />
          </div>
          <a href="#home">Back to top ↑</a>
        </div>
      </div>
      <div className={styles.signature} aria-hidden="true">
        <span>Aydin Gursoy.</span>
      </div>
    </footer>
  );
}
