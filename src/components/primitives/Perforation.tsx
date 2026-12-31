export function Perforation({
  color = 'var(--cream-rule)',
  orientation = 'horizontal',
  className = '',
}: {
  color?: string;
  orientation?: 'horizontal' | 'vertical';
  className?: string;
}) {
  const isHoriz = orientation === 'horizontal';
  return (
    <div
      aria-hidden="true"
      className={className}
      style={{
        width: isHoriz ? '100%' : '0.417vw',
        height: isHoriz ? '0.417vw' : '100%',
        backgroundImage: `radial-gradient(circle, ${color} 0.104vw, transparent 0.11vw)`,
        backgroundSize: '0.417vw 0.417vw',
        backgroundRepeat: isHoriz ? 'repeat-x' : 'repeat-y',
      }}
    />
  );
}
