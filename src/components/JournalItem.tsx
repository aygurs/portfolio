import { useId, useLayoutEffect, useState } from 'react';
import type { JournalEntry } from '../data/journal';
import { motionQuery, ScrollTrigger } from './animations/motion';
import useMagnetic from './animations/useMagnetic';
import ArrowUpRight from './ArrowUpRight';
import styles from './Journal.module.css';

export default function JournalItem({ entry }: { entry: JournalEntry }) {
  const [expanded, setExpanded] = useState(false);
  const panelId = useId();
  const control = useMagnetic<HTMLSpanElement>();

  useLayoutEffect(() => {
    if (!window.matchMedia(motionQuery).matches) ScrollTrigger.refresh();
  }, [expanded]);

  return (
    <article className={styles.entry}>
      <button
        type="button"
        className={styles.toggle}
        aria-expanded={expanded}
        aria-controls={panelId}
        onClick={() => setExpanded((isExpanded) => !isExpanded)}
      >
        <span className={styles.meta}>
          {entry.category}
          <span>{entry.date}</span>
        </span>
        <span className={styles.copy}>
          <span className={styles.title}>{entry.title}</span>
          <span className={styles.description}>{entry.summary}</span>
        </span>
        <span className={styles.control} ref={control} aria-hidden="true">
          <span className={styles.controlVisual} data-magnetic>
            <svg
              className={styles.plus}
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
          </span>
        </span>
      </button>
      <div
        id={panelId}
        className={`${styles.panel} ${expanded ? styles.expanded : ''}`}
        inert={!expanded}
        aria-hidden={!expanded}
        onTransitionEnd={(event) => {
          if (event.target === event.currentTarget) ScrollTrigger.refresh();
        }}
      >
        <div className={styles.panelInner}>
          <div className={styles.body}>
            <p>{entry.body}</p>
            {entry.links?.map((link) => (
              <a
                className={styles.entryLink}
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noreferrer"
              >
                {link.label} <ArrowUpRight />
              </a>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
