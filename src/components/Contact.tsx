import { contact } from '../data/contact';
import FadeIn from './animations/FadeIn';
import ActionLink from './ActionLink';
import styles from './Contact.module.css';

export default function Contact() {
  return (
    <section id="contact" className={styles.section} aria-labelledby="contact-title">
      <FadeIn>
        <p className={styles.label}>Get in touch</p>
        <h2 id="contact-title">
          Better starts
          <br />
          somewhere<span className="accent">.</span>
        </h2>
        <p className={styles.description}>
          Big or small, every idea is worth a conversation. I'm always up for exploring what's possible.
        </p>
        <ActionLink className={styles.link} href={`mailto:${contact.email}`}>
          Say hello
        </ActionLink>
      </FadeIn>
    </section>
  );
}
