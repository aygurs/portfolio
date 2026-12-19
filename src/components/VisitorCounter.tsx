import { useEffect, useState } from 'react';
import styles from './Footer.module.css';

export default function VisitorCounter() {
  const [count, setCount] = useState<string | null>(null);

  useEffect(() => {
    const analyticsScript = document.querySelector<HTMLScriptElement>(
      'script[data-goatcounter]',
    );
    const trackingUrl = analyticsScript?.dataset.goatcounter;

    if (!trackingUrl) return;

    const controller = new AbortController();

    async function loadCount(url: string) {
      try {
        const endpoint = new URL('/counter/TOTAL.json', url);
        const response = await fetch(endpoint, { signal: controller.signal });

        if (!response.ok) return;

        const data = await response.json();

        if (typeof data.count === 'string' && data.count.trim()) {
          setCount(data.count);
        }
      } catch {
        // If analytics is blocked or unavailable, leave the counter hidden.
      }
    }

    void loadCount(trackingUrl);

    return () => controller.abort();
  }, []);

  if (count === null) return null;

  return (
    <p className={styles.visitorCounter}>
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
      <span>{count} visits</span>
    </p>
  );
}
