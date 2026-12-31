'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import type { ProjectItem } from '@/lib/keystatic';
import { TapedPhoto } from '@/components/primitives/TapedPhoto';
import { HandwrittenNote } from '@/components/primitives/HandwrittenNote';
import { shuffledIndices } from '@/lib/arc';
import styles from './ScrapbookSection.module.css';

gsap.registerPlugin(ScrollTrigger);

export function ScrapbookSection({
  statement,
  projects,
}: {
  statement: string;
  projects: ProjectItem[];
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const [noteOffset, setNoteOffset] = useState({ x: 0, y: 0 });
  const dragOrigin = useRef<{ x: number; y: number } | null>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      // Center clear frosted OPP tape strip unrolls down the page with scroll
      gsap.fromTo(
        stripRef.current,
        { scaleY: 0.05 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            end: 'bottom 85%',
            scrub: true,
          },
        }
      );

      // Cardboard letters rise in shuffled order with scroll progress
      const letters = gsap.utils.toArray<HTMLElement>('[data-cb-letter]', sectionRef.current);
      if (letters.length) {
        const order = shuffledIndices(letters.length, 91);
        const ordered = order.map((i) => letters[i]).filter(Boolean) as HTMLElement[];
        gsap.fromTo(
          ordered,
          { yPercent: 125 },
          {
            yPercent: 0,
            stagger: 0.012,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 42%',
              end: 'center 35%',
              scrub: 0.45,
            },
          }
        );
      }
    },
    { scope: sectionRef, dependencies: [statement] }
  );

  const onNoteDown = (e: React.PointerEvent) => {
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    dragOrigin.current = { x: e.clientX - noteOffset.x, y: e.clientY - noteOffset.y };
  };

  const onNoteMove = (e: React.PointerEvent) => {
    if (!dragOrigin.current) return;
    setNoteOffset({
      x: e.clientX - dragOrigin.current.x,
      y: e.clientY - dragOrigin.current.y,
    });
  };

  const onNoteUp = () => {
    dragOrigin.current = null;
  };

  const words = statement.split(' ');

  return (
    <section ref={sectionRef} className={`${styles.section} paper-texture`}>
      {/* Center unrolling frosted clear OPP tape strip carrying project thumbnails */}
      <div ref={stripRef} className={styles.centerStrip} aria-hidden="true">
        <div className={styles.stripThumbs}>
          {projects.slice(0, 4).map((p) => (
            <div key={p.slug} className={styles.stripThumb}>
              <Image src={p.coverImage} alt="" width={160} height={160} className={styles.stripImg} />
            </div>
          ))}
        </div>
        <div className={styles.stripSerrated} />
      </div>

      {/* Left: Draggable yellow TO-DO sticky note + paper clip */}
      <div
        className={styles.stickyNote}
        style={{ transform: `translate3d(${noteOffset.x}px, ${noteOffset.y}px, 0) rotate(-3.5deg)` }}
        onPointerDown={onNoteDown}
        onPointerMove={onNoteMove}
        onPointerUp={onNoteUp}
        data-cursor="hand"
      >
        <img src="/textures/tape-1.svg" alt="" className={styles.stickyTape} aria-hidden="true" />
        <img src="/textures/paper-clip.svg" alt="" className={styles.paperClip} aria-hidden="true" />
        <h2 className={styles.stickyTitle}>TO-DO LIST</h2>
        <ul className={styles.stickyList}>
          <li>
            <span className={styles.todoCircle} aria-hidden="true" />
            <span>sketch wild ideas</span>
          </li>
          <li>
            <span className={styles.todoCircle} aria-hidden="true" />
            <span>prototype in 3D</span>
          </li>
          <li>
            <span className={styles.todoCircle} aria-hidden="true" />
            <span>make it stick</span>
          </li>
        </ul>
      </div>

      {/* Left lower: Taped artwork + handwritten note */}
      <div className={styles.artworkWrap}>
        <HandwrittenNote
          lines={['built for real', 'moments, not', 'sterile grids.']}
          color="var(--lime)"
          className={styles.artNote}
        />
        <TapedPhoto
          src="/placeholders/scrapbook-art.svg"
          alt="Paper craft collage artwork"
          tiltDeg={-6}
          tapeVariant={2}
          radiusClass="index"
          className={styles.artPhoto}
        />
      </div>

      {/* Right: Cardboard 51.4 x 65.5vw flush to right with per-letter scroll reveal */}
      <div className={styles.cardboard}>
        <img src="/textures/tape-2.svg" alt="" className={styles.cardboardTape} aria-hidden="true" />
        <p className={styles.statement} aria-label={statement}>
          {words.map((word, wIdx) => (
            <span key={wIdx} className={styles.wordGroup}>
              {Array.from(word).map((ch, cIdx) => (
                <span key={cIdx} className={styles.letterClip} aria-hidden="true">
                  <span data-cb-letter className={styles.letterInner}>
                    {ch}
                  </span>
                </span>
              ))}
            </span>
          ))}
        </p>
      </div>

      {/* Bottom right: Wrapped gift box */}
      <div className={styles.giftWrap}>
        <Image
          src="/placeholders/gift-box.svg"
          alt="Wrapped paper package"
          width={760}
          height={580}
          className={styles.giftImg}
        />
      </div>
    </section>
  );
}
