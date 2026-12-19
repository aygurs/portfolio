import type { ReactNode } from 'react';
import { useEntrance } from './useEntrance';
import styles from './Entrance.module.css';

export default function Stagger({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useEntrance(0.09);
  return (
    <div ref={ref} className={`${styles.reveal} ${className}`}>
      {children}
    </div>
  );
}
