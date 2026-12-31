'use client';

import Link from 'next/link';
import styles from './ExploreBadge.module.css';

export function ExploreBadge({
  href,
  label = 'EXPLORE',
  className = '',
}: {
  href: string;
  label?: string;
  className?: string;
}) {
  return (
    <Link href={href} className={`${styles.badge} ${className}`}>
      <span className={styles.limeWave} aria-hidden="true" />
      <span className={styles.dottedRing} aria-hidden="true" />
      <span className={styles.content}>
        <span className={styles.label}>{label}</span>
        <span className={styles.arrow} aria-hidden="true">
          ↗
        </span>
      </span>
    </Link>
  );
}
