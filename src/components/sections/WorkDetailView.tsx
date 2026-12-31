'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { ProjectItem, SiteSettings } from '@/lib/keystatic';
import { getProjectTheme } from '@/lib/themes';
import { HeaderMark } from '@/components/chrome/HeaderMark';
import { ArcHeading } from '@/components/primitives/ArcHeading';
import { PerforatedTag } from '@/components/primitives/PerforatedTag';
import { TapedPhoto } from '@/components/primitives/TapedPhoto';
import { HandwrittenNote } from '@/components/primitives/HandwrittenNote';
import { ProjectDisc3D } from '@/components/three/ProjectDisc3D';
import { Lightbox } from '@/components/primitives/Lightbox';
import styles from './WorkDetailView.module.css';

export function WorkDetailView({
  settings,
  project,
  nextProject,
}: {
  settings: SiteSettings;
  project: ProjectItem;
  nextProject: ProjectItem;
}) {
  const theme = getProjectTheme(project.themeSlot);
  const nextTheme = getProjectTheme(nextProject.themeSlot);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [openPower, setOpenPower] = useState(0);

  const statementWords = project.originStatement.split(' ');
  const lastWord = statementWords.pop() ?? '';

  return (
    <div style={{ backgroundColor: theme.bg }}>
      {/* 1. Hero */}
      <section className={`${styles.hero} paper-texture paper-curve-bottom`} style={{ backgroundColor: theme.bg }}>
        <HeaderMark brandName={settings.name} cornerCaption={settings.cornerCaption} />

        <div className={styles.backWrap}>
          <Link href="/work">
            <PerforatedTag text="← BACK TO INDEX" bg={theme.tagBg} ink={theme.tagInk} tiltDeg={-2} />
          </Link>
        </div>

        <div className={styles.heroCenter}>
          <ArcHeading
            text={project.name}
            preset="sliderWord"
            as="h1"
            revealMode="hero"
            className={styles.heroTitle}
            style={{ color: theme.word }}
          />
          <div className={styles.heroDisc}>
            <ProjectDisc3D faceColor={theme.tagBg} ringColor={theme.ring} edgeColor={theme.bg} />
          </div>
        </div>
      </section>

      {/* 2. Origin statement + taped photo */}
      <section className={`${styles.originSection} paper-texture paper-curve-bottom`} style={{ backgroundColor: theme.word }}>
        <div className={styles.originLeft}>
          <TapedPhoto
            src={project.coverImage}
            alt={project.name}
            tiltDeg={-4}
            tapeVariant={1}
            radiusClass="large"
            className={styles.originPhoto}
          />
        </div>
        <div className={styles.originRight}>
          <p className={styles.originStatement} style={{ color: theme.ring }}>
            {statementWords.join(' ')}{' '}
            <span className={styles.doubleUnderline}>{lastWord}</span>
          </p>
          <img src="/textures/tape-2.svg" alt="" className={styles.midTape} aria-hidden="true" />
        </div>
      </section>

      {/* 3. Variant cards */}
      <section className={`${styles.variantsSection} paper-texture`} style={{ backgroundColor: theme.bg }}>
        <div className={styles.variantsGrid}>
          {project.variants.map((v, i) => (
            <article
              key={v.title}
              className={styles.variantCard}
              style={{ transform: `rotate(${i % 2 === 0 ? -2 : 2.5}deg)` }}
            >
              <div className={styles.variantImgWrap}>
                <Image src={v.image} alt={v.title} width={600} height={600} className={styles.variantImg} />
              </div>
              <h2 className={styles.variantTitle}>{v.title}</h2>
              <p className={styles.variantSub}>{v.subtitle}</p>
              <div className={styles.variantChips}>
                {v.chips.map((c) => (
                  <span key={c} className={styles.chip}>
                    {c}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. SUPER / POWERS */}
      <section className={`${styles.powersSection} paper-texture`} style={{ backgroundColor: theme.bg }}>
        <div className={styles.powersFrame}>
          <span className={styles.powersSide} style={{ color: theme.word }}>
            SUPER
          </span>
          <div className={styles.powersStack}>
            {project.superPowers.map((sp, i) => {
              const isOpen = openPower === i;
              return (
                <button
                  key={sp.title}
                  type="button"
                  onClick={() => setOpenPower(i)}
                  className={`${styles.powerCard} ${isOpen ? styles.powerCardOpen : ''}`}
                >
                  <span className={styles.powerTitle}>{sp.title}</span>
                  <span className={styles.powerDesc}>{sp.description}</span>
                </button>
              );
            })}
          </div>
          <span className={styles.powersSide} style={{ color: theme.word }}>
            POWERS
          </span>
        </div>
      </section>

      {/* 5. Reel (click opens Lightbox) */}
      <section className={`${styles.reelSection} paper-texture`} style={{ backgroundColor: theme.bg }}>
        <div className={styles.reelHeader}>
          <HandwrittenNote lines={['click any frame', 'to inspect']} />
        </div>
        <div className={styles.reelRow}>
          {project.reelImages.map((img, i) => (
            <div key={`${img}-${i}`} className={styles.reelItem}>
              <TapedPhoto
                src={img}
                alt={`${project.name} frame ${i + 1}`}
                tiltDeg={i % 2 === 0 ? -2.5 : 2.5}
                tapeVariant={i % 2 === 0 ? 1 : 2}
                radiusClass="slider"
                onClick={() => setLightboxIdx(i)}
              />
            </div>
          ))}
        </div>
      </section>

      {/* 6. Next Up */}
      <section className={`${styles.nextSection} paper-texture`} style={{ backgroundColor: nextTheme.bg }}>
        <Link href={`/work/${nextProject.slug}`} className={styles.nextLink}>
          <span className={styles.nextKicker} style={{ color: nextTheme.word }}>
            NEXT UP
          </span>
          <h2 className={styles.nextTitle} style={{ color: nextTheme.word }}>
            {nextProject.name}
          </h2>
          <div className={styles.nextDisc}>
            <ProjectDisc3D faceColor={nextTheme.tagBg} ringColor={nextTheme.ring} edgeColor={nextTheme.bg} />
          </div>
        </Link>
      </section>

      <Lightbox
        images={project.reelImages}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChange={setLightboxIdx}
      />
    </div>
  );
}
