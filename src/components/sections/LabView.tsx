'use client';

import { useState } from 'react';
import type { SiteSettings } from '@/lib/keystatic';
import { PROJECT_THEMES } from '@/lib/themes';
import { HeaderMark } from '@/components/chrome/HeaderMark';
import { Paper } from '@/components/primitives/Paper';
import { CurvedSection } from '@/components/primitives/CurvedSection';
import { ArcText } from '@/components/primitives/ArcText';
import { RiseText } from '@/components/primitives/RiseText';
import { Tag } from '@/components/primitives/Tag';
import { Perforation } from '@/components/primitives/Perforation';
import { TapedPhoto } from '@/components/primitives/TapedPhoto';
import { HandNote } from '@/components/primitives/HandNote';
import { ArrowDot } from '@/components/primitives/ArrowDot';
import { ExploreBadge } from '@/components/primitives/ExploreBadge';
import styles from './LabView.module.css';

export function LabView({ settings }: { settings: SiteSettings }) {
  const [replayCount, setReplayCount] = useState(0);
  const [peelState, setPeelState] = useState(false);

  return (
    <div className={styles.lab}>
      <CurvedSection variant="bottom" color="var(--lime)" ink="var(--ink)" className={styles.hero}>
        <HeaderMark brandName={settings.name} cornerCaption="FOUNDATION COMPONENT LAB" />
        <div className={styles.heroInner}>
          <ArcText text="DESIGN LAB" preset="homeHero" as="h1" className={styles.heroTitle} />
          <div className={styles.controls}>
            <button
              type="button"
              onClick={() => setReplayCount((c) => c + 1)}
              className={styles.replayBtn}
            >
              REPLAY ANIMATIONS ↻
            </button>
            <button
              type="button"
              onClick={() => setPeelState((p) => !p)}
              className={styles.replayBtn}
            >
              TOGGLE TAPE PEEL ({peelState ? '1' : '0'})
            </button>
          </div>
        </div>
      </CurvedSection>

      {PROJECT_THEMES.map((theme, idx) => (
        <CurvedSection
          key={theme.slot}
          variant={idx === PROJECT_THEMES.length - 1 ? 'top' : 'bottom'}
          color={theme.bg}
          ink={theme.ink}
          className={styles.themeBand}
        >
          <div className={styles.bandInner}>
            <div className={styles.bandHeader}>
              <Tag text={`SLOT ${idx + 1}: ${theme.slot}`} bg={theme.tagBg} ink={theme.tagInk} tiltDeg={-2} />
              <div className={styles.perfWrap}>
                <Perforation color={theme.ring} />
              </div>
              <ArrowDot bg={theme.tagBg} ink={theme.tagInk} />
            </div>

            <div className={styles.grid}>
              <Paper color={theme.word} ink={theme.ring} className={styles.card}>
                <span className={styles.cardLabel}>ARC TEXT + RISE TEXT</span>
                <ArcText text={theme.slot} preset="sliderWord" as="h2" className={styles.arcDemo} />
                <RiseText
                  text="SHUFFLED LETTER RISE"
                  mode="letters"
                  replayKey={replayCount}
                  className={styles.riseLetters}
                />
                <RiseText
                  text={'Body copy rises by line.\nTwo inks per surface.'}
                  mode="lines"
                  replayKey={replayCount}
                  className={styles.riseLines}
                />
              </Paper>

              <div className={styles.photoCol}>
                <div style={{ '--peel': peelState ? 0.85 : 0 } as React.CSSProperties}>
                  <TapedPhoto
                    src={`/placeholders/project-${idx + 1}.svg`}
                    alt={`${theme.slot} specimen`}
                    tiltDeg={idx % 2 === 0 ? -4 : 4}
                    tapeVariant={idx % 2 === 0 ? 1 : 2}
                    radiusClass="slider"
                    className={styles.labPhoto}
                  />
                </div>
                <HandNote
                  key={`${theme.slot}-${replayCount}`}
                  lines={[`${theme.slot} theme`, 'handwritten note']}
                  color="var(--ink)"
                />
              </div>

              <div className={styles.badgeCol}>
                <ExploreBadge href="/work" />
              </div>
            </div>
          </div>
        </CurvedSection>
      ))}
    </div>
  );
}
