import NameMarquee from './NameMarquee';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section id="home" className={styles.hero} aria-labelledby="hero-name">
      <div className={styles.details}>
        <p>Software Engineer</p>
        <p>Based in the UK</p>
      </div>
      <NameMarquee />
      <h1 id="hero-name" className={styles.statement}>
        <span className="sr-only">Aydin Gursoy — Software Engineer. </span>
        Building for better<span className="accent">.</span>
      </h1>
    </section>
  );
}
