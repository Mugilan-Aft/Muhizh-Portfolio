'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'motion/react';
import type { PostItem, SiteSettings } from '@/lib/keystatic';
import { HeaderMark } from '@/components/chrome/HeaderMark';
import { ArcHeading } from '@/components/primitives/ArcHeading';
import { TapedPhoto } from '@/components/primitives/TapedPhoto';
import styles from './BlogIndexView.module.css';

export function BlogIndexView({
  settings,
  posts,
}: {
  settings: SiteSettings;
  posts: PostItem[];
}) {
  const [filter, setFilter] = useState<'all' | 'event' | 'news'>('all');
  const lead = posts[0];
  const rest = posts.slice(1).filter((p) => (filter === 'all' ? true : p.category === filter));

  const counts = {
    all: posts.length,
    event: posts.filter((p) => p.category === 'event').length,
    news: posts.filter((p) => p.category === 'news').length,
  };

  return (
    <section className={`${styles.page} paper-texture`}>
      <HeaderMark brandName={settings.name} cornerCaption={settings.cornerCaption} />

      <div className={styles.titleWrap}>
        <ArcHeading text="NEWS & NOTES" preset="news" as="h1" revealMode="news" className={styles.title} />
      </div>

      {lead && (
        <Link href={`/blog/${lead.slug}`} className={styles.leadPair}>
          <div className={styles.leadPhotoWrap}>
            <Image src={lead.coverImage} alt={lead.title} width={900} height={700} className={styles.leadImg} priority />
          </div>
          <img src="/textures/tape-3.svg" alt="" className={styles.leadTape} aria-hidden="true" />
          <div className={styles.leadCard}>
            <span className={styles.leadDay}>{lead.date.slice(-2)}</span>
            <h2 className={styles.leadTitle}>{lead.title}</h2>
            <p className={styles.leadExcerpt}>{lead.excerpt}</p>
          </div>
        </Link>
      )}

      <div className={styles.gridArea}>
        <aside className={styles.filters} aria-label="Filter posts">
          {(['all', 'event', 'news'] as const).map((key) => {
            const active = filter === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`${styles.filterBtn} ${active ? styles.filterActive : ''}`}
              >
                <span>{key.toUpperCase()}</span>
                <span className={styles.count}>({counts[key]})</span>
              </button>
            );
          })}
        </aside>

        <motion.div layout className={styles.cardsGrid}>
          {rest.map((post) => (
            <motion.article layout key={post.slug} className={styles.card}>
              <Link href={`/blog/${post.slug}`} className={styles.cardLink}>
                <span className={styles.cardMeta}>
                  {post.category.toUpperCase()} • {post.date}
                </span>
                <h3 className={styles.cardTitle}>{post.title}</h3>
                <div className={styles.cardPhoto}>
                  <TapedPhoto
                    src={post.coverImage}
                    alt={post.title}
                    tiltDeg={-10.2}
                    tapeVariant={1}
                    radiusClass="index"
                  />
                </div>
              </Link>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
