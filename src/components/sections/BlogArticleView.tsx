'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { PostItem, SiteSettings } from '@/lib/keystatic';
import { HeaderMark } from '@/components/chrome/HeaderMark';
import { ArcHeading } from '@/components/primitives/ArcHeading';
import { HandwrittenNote } from '@/components/primitives/HandwrittenNote';
import styles from './BlogArticleView.module.css';

export function BlogArticleView({
  settings,
  post,
  related,
}: {
  settings: SiteSettings;
  post: PostItem;
  related: PostItem[];
}) {
  const [copied, setCopied] = useState(false);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard restrictions
    }
  };

  return (
    <div className={styles.wrap}>
      <section className={`${styles.header} paper-texture`}>
        <HeaderMark brandName={settings.name} cornerCaption={settings.cornerCaption} />
        <div className={styles.headerGrid}>
          <div className={styles.metaCol}>
            <span className={styles.date}>{post.date}</span>
            <ArcHeading text={post.title} preset="none" as="h1" revealMode="hero" className={styles.title} />
            <HandwrittenNote lines={[post.note]} />
          </div>
          <div className={styles.photoCol}>
            <Image src={post.coverImage} alt={post.title} width={900} height={700} className={styles.heroImg} priority />
          </div>
        </div>
      </section>

      <section className={styles.sheetWrap}>
        <article className={styles.sheet}>
          <div className={`${styles.punchedTop} perforated-top`} aria-hidden="true" />
          <div className={styles.sheetGrid}>
            <div className={styles.bodyCol}>
              <p className={styles.lead}>{post.excerpt}</p>
              {post.bodyText.split('\n\n').map((para, i) => (
                <p key={i} className={styles.para}>
                  {para}
                </p>
              ))}
            </div>
            <aside className={styles.shareCol}>
              <span className={styles.shareLabel}>SHARE</span>
              <a href={`mailto:?subject=${encodeURIComponent(post.title)}`} className={styles.shareBtn}>
                EMAIL
              </a>
              <button type="button" onClick={copyLink} className={styles.shareBtn}>
                {copied ? 'COPIED!' : 'COPY LINK'}
              </button>
              <Link href="/blog" className={styles.backLink}>
                ← BACK TO NEWS
              </Link>
            </aside>
          </div>
        </article>

        {related.length > 0 && (
          <div className={styles.related}>
            <h2 className={styles.relatedHeading}>MORE NOTES</h2>
            <div className={styles.relatedGrid}>
              {related.map((r) => (
                <Link key={r.slug} href={`/blog/${r.slug}`} className={styles.relatedCard}>
                  <span>{r.date}</span>
                  <strong>{r.title}</strong>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
