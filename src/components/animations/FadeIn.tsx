import type { ReactNode } from 'react';
import { useEntrance } from './useEntrance';
import styles from './Entrance.module.css';

export default function FadeIn({ children }: { children: ReactNode }) {
  const ref = useEntrance();
  return (
    <div ref={ref} className={styles.reveal}>
      {children}
    </div>
  );
}
