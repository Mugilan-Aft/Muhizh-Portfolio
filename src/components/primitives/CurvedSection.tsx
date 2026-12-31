import React from 'react';

interface CurvedSectionProps {
  variant?: 'bottom' | 'top';
  color?: string;
  ink?: string;
  className?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export function CurvedSection({
  variant = 'bottom',
  color = 'var(--lime)',
  ink = 'var(--ink)',
  className = '',
  children,
  style,
}: CurvedSectionProps) {
  if (variant === 'top') {
    return (
      <section
        className={`paper-texture ${className}`}
        style={{
          backgroundColor: color,
          color: ink,
          position: 'relative',
          paddingTop: '12vw',
          ...style,
        }}
      >
        <svg
          viewBox="0 0 1456 150.5"
          preserveAspectRatio="none"
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '-10.2vw',
            left: 0,
            width: '100%',
            height: '10.336vw',
            pointerEvents: 'none',
          }}
        >
          <path d="M0 150.5 C320 10 1020 10 1456 150.5 L1456 150.5 L0 150.5 Z" fill={color} />
        </svg>
        <div style={{ position: 'relative', zIndex: 3 }}>{children}</div>
      </section>
    );
  }

  return (
    <section
      className={`paper-texture paper-curve-bottom ${className}`}
      style={{
        backgroundColor: color,
        color: ink,
        position: 'relative',
        paddingBottom: '12vw',
        ...style,
      }}
    >
      <div style={{ position: 'relative', zIndex: 3 }}>{children}</div>
    </section>
  );
}
