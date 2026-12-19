import ScrollReveal from './animations/ScrollReveal';
import styles from './Quote.module.css';

export default function Quote() {
  return (
    <section className={styles.quote} aria-label="Personal philosophy">
      <ScrollReveal text="I want to understand more, build better and do something good along the way." />
    </section>
  );
}
