import type { ContentMode } from '../types';
import styles from './DayNightToggle.module.css';

interface Props {
  mode: ContentMode;
  onChange: (mode: ContentMode) => void;
  skillsLabel: string;
  conceptsLabel: string;
  ariaLabel: string;
}

export default function ContentModeToggle({
  mode,
  onChange,
  skillsLabel,
  conceptsLabel,
  ariaLabel,
}: Props) {
  return (
    <div className={styles.toggle} role="group" aria-label={ariaLabel}>
      <button
        type="button"
        className={`${styles.btn} ${mode === 'skills' ? styles.activeSkills : ''}`}
        onClick={() => onChange('skills')}
        aria-pressed={mode === 'skills'}
      >
        {skillsLabel}
      </button>
      <button
        type="button"
        className={`${styles.btn} ${mode === 'concepts' ? styles.activeConcepts : ''}`}
        onClick={() => onChange('concepts')}
        aria-pressed={mode === 'concepts'}
      >
        {conceptsLabel}
      </button>
    </div>
  );
}
