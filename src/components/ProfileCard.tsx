import ActionLink from './ActionLink';
import SocialLink from './SocialLink';
import styles from './ProfileCard.module.css';

export default function ProfileCard() {
  return (
    <aside className={styles.card} aria-label="Profile">
      <img
        className={styles.portrait}
        src="/portrait-640.webp"
        srcSet="/portrait-320.webp 320w, /portrait-640.webp 640w, /portrait-960.webp 960w"
        sizes="(max-width: 768px) min(286px, calc(100vw - 82px)), (max-height: 660px) 286px, 254px"
        alt=""
        loading="lazy"
        decoding="async"
        width="640"
        height="846"
      />
      <div className={styles.info}>
        <h2>
          Aydin Gursoy<span className="accent">.</span>
        </h2>
        <p>Software Engineer · UK</p>
        <div className={styles.socials}>
          <SocialLink platform="github" />
          <SocialLink platform="linkedin" />
        </div>
        <ActionLink className={styles.contact} href="#contact">
          Get in touch
        </ActionLink>
      </div>
    </aside>
  );
}
