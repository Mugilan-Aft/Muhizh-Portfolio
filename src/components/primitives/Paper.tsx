import React from 'react';

interface PaperProps {
  color?: string;
  ink?: string;
  className?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export function Paper({
  color = 'var(--lime)',
  ink = 'var(--ink)',
  className = '',
  children,
  style,
}: PaperProps) {
  return (
    <div
      className={`paper-texture ${className}`}
      style={{ backgroundColor: color, color: ink, position: 'relative', ...style }}
    >
      <div style={{ position: 'relative', zIndex: 3 }}>{children}</div>
    </div>
  );
}
