import type { ReactNode } from 'react';
import ArrowUpRight from './ArrowUpRight';
import styles from './ActionLink.module.css';

type ActionLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
};

export default function ActionLink({ href, children, className = '' }: ActionLinkProps) {
  return (
    <a href={href} className={[styles.link, className].filter(Boolean).join(' ')}>
      <span>{children}</span>
      <ArrowUpRight className={styles.arrow} />
    </a>
  );
}
