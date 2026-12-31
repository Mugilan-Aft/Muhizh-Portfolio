'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { ProjectItem, SiteSettings } from '@/lib/keystatic';
import { getProjectTheme } from '@/lib/themes';
import { HeaderMark } from '@/components/chrome/HeaderMark';
import { ArcHeading } from '@/components/primitives/ArcHeading';
import { HandwrittenNote } from '@/components/primitives/HandwrittenNote';
import styles from './WorkIndexView.module.css';

export function WorkIndexView({
  settings,
  projects,
}: {
  settings: SiteSettings;
  projects: ProjectItem[];
}) {
  const [hoveredBg, setHoveredBg] = useState<string | null>(null);
  const [hoveredProject, setHoveredProject] = useState<ProjectItem | null>(null);

  return (
    <section
      className={`${styles.page} paper-texture`}
      style={{ backgroundColor: hoveredBg ?? 'var(--lime)' }}
    >
      <HeaderMark brandName={settings.name} cornerCaption={settings.cornerCaption} />

      <div className={styles.header}>
        <ArcHeading text="SELECTED WORK" preset="none" as="h1" revealMode="hero" className={styles.title} />
        <div className={styles.noteSlot}>
          {hoveredProject && (
            <HandwrittenNote lines={[`${hoveredProject.describingWord} • ${hoveredProject.year} →`]} />
          )}
        </div>
      </div>

      {/* Overlapping disc row sitting on a darker hill shape */}
      <div className={styles.hillStage}>
        <div className={styles.hillShape} aria-hidden="true" />
        <div className={styles.discsRow}>
          {projects.map((p, idx) => {
            const theme = getProjectTheme(p.themeSlot || idx);
            const yOffset = idx % 2 === 0 ? '-1.5vw' : '1.5vw';
            return (
              <Link
                key={p.slug}
                href={`/work/${p.slug}`}
                className={styles.disc}
                style={{
                  backgroundColor: theme.bg,
                  borderColor: theme.ring,
                  marginTop: yOffset,
                }}
                onMouseEnter={() => {
                  setHoveredBg(theme.bg);
                  setHoveredProject(p);
                }}
                onMouseLeave={() => {
                  setHoveredBg(null);
                  setHoveredProject(null);
                }}
              >
                <span className={styles.discHole} />
                <span className={styles.discWord} style={{ color: theme.word }}>
                  {p.describingWord}
                </span>
                <span className={styles.discName}>{p.name}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
