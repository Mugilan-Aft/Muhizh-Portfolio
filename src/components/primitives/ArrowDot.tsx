'use client';

export function ArrowDot({
  bg = 'var(--lime)',
  ink = 'var(--ink)',
  sizeVw = 2.2,
  className = '',
}: {
  bg?: string;
  ink?: string;
  sizeVw?: number;
  className?: string;
}) {
  return (
    <span
      className={className}
      aria-hidden="true"
      style={{
        width: `max(24px, ${sizeVw}vw)`,
        height: `max(24px, ${sizeVw}vw)`,
        borderRadius: '50%',
        backgroundColor: bg,
        color: ink,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 800,
        fontSize: `max(12px, ${sizeVw * 0.5}vw)`,
        transition: 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
      }}
    >
      ↗
    </span>
  );
}
