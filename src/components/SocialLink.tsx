import { contact } from '../data/contact';
import ArrowUpRight from './ArrowUpRight';
import styles from './SocialLink.module.css';

type SocialLinkProps = {
  platform: 'github' | 'linkedin';
};

export default function SocialLink({ platform }: SocialLinkProps) {
  const isGitHub = platform === 'github';

  return (
    <a className={styles.link} href={contact[platform]} target="_blank" rel="noreferrer">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        {isGitHub ? (
          <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.8-1.33-3.8-1.33-.51-1.3-1.25-1.64-1.25-1.64-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.09 1.16A10.73 10.73 0 0 1 12 6.18c.96 0 1.92.13 2.82.38 2.15-1.46 3.09-1.16 3.09-1.16.61 1.55.23 2.7.11 2.98.72.79 1.16 1.8 1.16 3.03 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.04.76 2.1v3.07c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75Z" />
        ) : (
          <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96C2 21.32 2.69 22 3.55 22h16.9c.86 0 1.55-.68 1.55-1.52V3.52C22 2.68 21.31 2 20.45 2ZM8 19H5V9.5h3V19ZM6.5 8.2a1.74 1.74 0 1 1 0-3.48 1.74 1.74 0 0 1 0 3.48ZM19 19h-3v-4.62c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.78 1.2-1.78 2.44V19H9.7V9.5h2.88v1.3h.04a3.16 3.16 0 0 1 2.84-1.56c3.04 0 3.54 2 3.54 4.6V19Z" />
        )}
      </svg>
      <span>{isGitHub ? 'GitHub' : 'LinkedIn'}</span>
      <ArrowUpRight className={styles.arrow} />
    </a>
  );
}
