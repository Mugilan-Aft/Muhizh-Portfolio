import Link from 'next/link';
import Image from 'next/image';
import styles from './ClosingPair.module.css';

export function ClosingPair({
  headline,
  subline,
}: {
  headline: string;
  subline: string;
}) {
  return (
    <section className={`${styles.section} paper-texture`}>
      <div className={styles.pair}>
        <div className={styles.photoCard}>
          <Image
            src="/placeholders/closing-photo.svg"
            alt="Portfolio project collage"
            width={900}
            height={900}
            className={styles.photo}
          />
        </div>

        <img src="/textures/tape-3.svg" alt="" className={styles.joinTape} aria-hidden="true" />

        <Link href="/contact" className={styles.darkCard}>
          <h2 className={styles.headline}>{headline}</h2>
          <p className={styles.subline}>{subline}</p>
        </Link>
      </div>
    </section>
  );
}
