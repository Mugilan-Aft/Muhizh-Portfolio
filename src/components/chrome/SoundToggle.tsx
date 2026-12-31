'use client';

import { useEffect, useState } from 'react';
import { soundController } from '@/lib/sound';
import styles from './SoundToggle.module.css';

export function SoundToggle() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    return soundController.subscribe(setOn);
  }, []);

  return (
    <button
      type="button"
      onClick={() => soundController.toggle()}
      className={`${styles.pill} ${on ? styles.active : ''}`}
      aria-label={on ? 'Mute sound' : 'Enable sound'}
      aria-pressed={on}
    >
      <span className={styles.knob} aria-hidden="true" />
      <span className={styles.icon} aria-hidden="true">
        <svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" stroke="none" />
          {on ? (
            <>
              <path d="M15.5 8.5a5 5 0 0 1 0 7" />
              <path d="M18.5 6a8.5 8.5 0 0 1 0 12" />
            </>
          ) : (
            <path d="M16 9l5 6m0-6l-5 6" />
          )}
        </svg>
      </span>
    </button>
  );
}
