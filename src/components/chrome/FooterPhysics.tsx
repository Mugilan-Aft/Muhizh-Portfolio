'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Matter from 'matter-js';
import type { SiteSettings, ProjectItem } from '@/lib/keystatic';
import { getProjectTheme } from '@/lib/themes';
import { ArcHeading } from '@/components/primitives/ArcHeading';
import { soundController } from '@/lib/sound';
import styles from './FooterPhysics.module.css';

interface DiscSpec {
  id: string;
  kind: 'social' | 'project';
  label: string;
  href?: string;
  color: string;
  ink: string;
  radiusVw: number;
  image?: string;
}

export function FooterPhysics({
  settings,
  projects,
}: {
  settings: SiteSettings;
  projects: ProjectItem[];
}) {
  const arenaRef = useRef<HTMLDivElement>(null);
  const discRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [started, setStarted] = useState(false);

  const navLinks = [
    { label: 'WORK', href: '/work' },
    { label: 'ABOUT', href: '/about' },
    ...(settings.blogEnabled ? [{ label: 'BLOG', href: '/blog' }] : []),
    { label: 'CONTACT', href: '/contact' },
  ];

  // 4 link discs (Instagram, Facebook, email, phone — hidden if empty) + 4 picture discs
  const socialDiscs: DiscSpec[] = [
    ...(settings.instagram
      ? [{ id: 'ig', kind: 'social' as const, label: 'IG', href: settings.instagram, color: '#B6FE00', ink: '#013900', radiusVw: 6.35 }]
      : []),
    ...(settings.facebook
      ? [{ id: 'fb', kind: 'social' as const, label: 'FB', href: settings.facebook, color: '#B6FE00', ink: '#013900', radiusVw: 6.35 }]
      : []),
    ...(settings.email
      ? [{ id: 'em', kind: 'social' as const, label: '@', href: `mailto:${settings.email}`, color: '#B6FE00', ink: '#013900', radiusVw: 6.35 }]
      : []),
    ...(settings.phone
      ? [{ id: 'ph', kind: 'social' as const, label: 'TEL', href: `tel:${settings.phone.replace(/\s+/g, '')}`, color: '#B6FE00', ink: '#013900', radiusVw: 6.35 }]
      : []),
  ];

  const dragStart = useRef<{ x: number; y: number } | null>(null);
  const wasDragged = useRef(false);

  const projectDiscs: DiscSpec[] = projects.slice(0, 4).map((p, i) => {
    const theme = getProjectTheme(p.themeSlot || i);
    return {
      id: p.slug,
      kind: 'project',
      label: p.name.toUpperCase(),
      href: `/work/${p.slug}`,
      color: theme.bg,
      ink: theme.word,
      radiusVw: 9.35,
      image: p.coverImage,
    };
  });

  const allDiscs = [...socialDiscs, ...projectDiscs];

  useEffect(() => {
    const el = arenaRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setStarted(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!started || !arenaRef.current) return;
    const container = arenaRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;
    if (width === 0 || height === 0) return;

    const isMobile = window.innerWidth <= 743;
    const vw = window.innerWidth / 100;
    const scaleFactor = isMobile ? 1.58 : 1;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      allDiscs.forEach((d, idx) => {
        const node = discRefs.current[idx];
        if (!node) return;
        const rPx = d.radiusVw * vw * scaleFactor;
        const x = ((idx + 0.5) / allDiscs.length) * width;
        const y = height - rPx - 8;
        node.style.transform = `translate3d(${x - rPx}px, ${y - rPx}px, 0)`;
      });
      return;
    }

    const engine = Matter.Engine.create({
      gravity: { x: 0, y: 1.25 },
    });

    const wallOpts = { isStatic: true, restitution: 0.45, friction: 0.4 };
    const floor = Matter.Bodies.rectangle(width / 2, height + 30, width * 2, 60, wallOpts);
    const leftWall = Matter.Bodies.rectangle(-30, height / 2, 60, height * 2, wallOpts);
    const rightWall = Matter.Bodies.rectangle(width + 30, height / 2, 60, height * 2, wallOpts);
    Matter.Composite.add(engine.world, [floor, leftWall, rightWall]);

    const bodies = allDiscs.map((d, idx) => {
      const rPx = Math.max(28, d.radiusVw * vw * scaleFactor);
      const startX = width * (0.12 + (idx / Math.max(1, allDiscs.length - 1)) * 0.76);
      const startY = -rPx * 2 - idx * 45;
      return Matter.Bodies.circle(startX, startY, rPx, {
        restitution: 0.52,
        friction: 0.28,
        frictionAir: 0.008,
        density: 0.002,
      });
    });

    Matter.Composite.add(engine.world, bodies);

    const mouse = Matter.Mouse.create(container);
    const mouseConstraint = Matter.MouseConstraint.create(engine, {
      mouse,
      constraint: { stiffness: 0.2, render: { visible: false } },
    });
    Matter.Composite.add(engine.world, mouseConstraint);

    let lastSound = 0;
    Matter.Events.on(engine, 'collisionStart', () => {
      const now = performance.now();
      if (now - lastSound > 160) {
        soundController.play('ballHit');
        lastSound = now;
      }
    });

    let rafId = 0;
    const step = () => {
      Matter.Engine.update(engine, 1000 / 60);
      bodies.forEach((body, idx) => {
        const node = discRefs.current[idx];
        const disc = allDiscs[idx];
        if (!node || !disc) return;
        const rPx = Math.max(28, disc.radiusVw * vw * scaleFactor);
        node.style.transform = `translate3d(${body.position.x - rPx}px, ${body.position.y - rPx}px, 0) rotate(${body.angle}rad)`;
      });
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafId);
      Matter.Composite.clear(engine.world, false);
      Matter.Engine.clear(engine);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [started]);

  return (
    <footer className={`${styles.footer} paper-texture`}>
      {/* Curved top edge biting into the section above */}
      <svg className={styles.topCurve} viewBox="0 0 1456 150.5" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 150.5 C320 10 1020 10 1456 150.5 L1456 150.5 L0 150.5 Z" fill="var(--forest)" />
      </svg>

      <div className={styles.inner}>
        <nav className={styles.nav} aria-label="Footer navigation">
          {navLinks.map((item) => (
            <Link key={item.href} href={item.href} className={styles.navLink}>
              <span className={styles.navWord}>
                {item.label.split('').map((ch, cIdx) => (
                  <span
                    key={cIdx}
                    className={styles.navChar}
                    style={{ transitionDelay: `${cIdx * 35}ms` }}
                    data-char={ch}
                  >
                    {ch}
                  </span>
                ))}
              </span>
              <span className={styles.navDot} aria-hidden="true" />
            </Link>
          ))}
        </nav>

        <div className={styles.brandRow}>
          <span className={styles.footerLogo}>{settings.name}</span>
        </div>

        <div className={styles.headlineWrap}>
          <ArcHeading text={settings.footerLine} preset="footer" className={styles.headline} as="h2" />
        </div>

        <div ref={arenaRef} className={styles.arena}>
          {allDiscs.map((d, idx) => (
            <div
              key={d.id}
              ref={(el) => {
                discRefs.current[idx] = el;
              }}
              className={`${styles.disc} ${d.kind === 'social' ? styles.socialDisc : styles.projectDisc}`}
              style={{
                width: `${d.radiusVw * 2}vw`,
                height: `${d.radiusVw * 2}vw`,
                backgroundColor: d.color,
                color: d.kind === 'social' ? d.ink : '#013900',
              }}
              onPointerDown={(e) => {
                dragStart.current = { x: e.clientX, y: e.clientY };
                wasDragged.current = false;
              }}
              onPointerMove={(e) => {
                if (!dragStart.current) return;
                const dist = Math.hypot(e.clientX - dragStart.current.x, e.clientY - dragStart.current.y);
                if (dist > 6) wasDragged.current = true;
              }}
              onPointerUp={() => {
                dragStart.current = null;
              }}
              data-cursor="hand"
            >
              {d.kind === 'social' && d.href ? (
                <a
                  href={d.href}
                  target={d.href.startsWith('http') ? '_blank' : undefined}
                  rel={d.href.startsWith('http') ? 'noreferrer' : undefined}
                  className={styles.discLink}
                  aria-label={d.label}
                  onClick={(e) => {
                    if (wasDragged.current) e.preventDefault();
                  }}
                >
                  <span>{d.label}</span>
                </a>
              ) : (
                <div className={styles.projectDiscInner}>
                  <span className={styles.discHole} />
                  <span className={styles.discTitle}>{d.label}</span>
                </div>
              )}
            </div>
          ))}
        </div>

        <p className={styles.copyright}>{settings.copyright}</p>
      </div>
    </footer>
  );
}
