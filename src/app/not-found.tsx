import Link from 'next/link';
import { getSiteSettings } from '@/lib/keystatic';
import { HeaderMark } from '@/components/chrome/HeaderMark';

export default async function NotFound() {
  const settings = await getSiteSettings();

  return (
    <section
      className="paper-texture"
      style={{
        minHeight: '85svh',
        backgroundColor: 'var(--lime)',
        color: 'var(--ink)',
        padding: '14vw 4vw 18vw',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        gap: '2.5vw',
        position: 'relative',
      }}
    >
      <HeaderMark brandName={settings.name} cornerCaption={settings.cornerCaption} />
      <h1
        className="display-type"
        style={{
          fontSize: 'clamp(72px, 16vw, 260px)',
          lineHeight: 0.8,
        }}
      >
        404
      </h1>
      <p style={{ fontWeight: 600, fontSize: 'max(14px, 1.3vw)' }}>
        This sheet peeled right off the board.
      </p>
      <Link
        href="/"
        className="display-type"
        style={{
          backgroundColor: 'var(--ink)',
          color: 'var(--lime)',
          padding: '1.1vw 2.8vw',
          borderRadius: '9999px',
          fontSize: 'max(14px, 1.8vw)',
          boxShadow: 'var(--shadow-hard)',
        }}
      >
        BACK HOME ↗
      </Link>
    </section>
  );
}
