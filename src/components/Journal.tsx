import { journalEntries } from '../data/journal';
import FadeIn from './animations/FadeIn';
import JournalItem from './JournalItem';
import styles from './Journal.module.css';

export default function Journal() {
  return (
    <section id="journal" className={styles.section} aria-labelledby="journal-title">
      <FadeIn>
        <p className={styles.label}>Notes from the journey</p>
        <h2 id="journal-title">
          Journal<span className="accent">.</span>
        </h2>
        <p className={styles.intro}>
          Things I’ve built, milestones along the way, and thoughts on what I’m learning.
        </p>
      </FadeIn>
      <div className={styles.list}>
        {journalEntries.map((entry) => (
          <FadeIn key={entry.title}>
            <JournalItem entry={entry} />
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
