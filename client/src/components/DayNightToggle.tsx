import type { EmphasisMode } from '../types';
import styles from './DayNightToggle.module.css';

interface Props {
  mode: EmphasisMode;
  onChange: (mode: EmphasisMode) => void;
}

export default function DayNightToggle({ mode, onChange }: Props) {
  return (
    <div className={styles.toggle} role="group" aria-label="Mode jour nuit">
      <button
        type="button"
        className={`${styles.btn} ${mode === 'day' ? styles.active : ''}`}
        onClick={() => onChange('day')}
        aria-pressed={mode === 'day'}
      >
        ☀ Compétences
      </button>
      <button
        type="button"
        className={`${styles.btn} ${mode === 'night' ? styles.active : ''}`}
        onClick={() => onChange('night')}
        aria-pressed={mode === 'night'}
      >
        🌙 Concepts
      </button>
    </div>
  );
}
