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
        {on ? 'ON' : 'OFF'}
      </span>
    </button>
  );
}
