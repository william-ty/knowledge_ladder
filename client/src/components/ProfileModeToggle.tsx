import type { ProfileMode } from '../types';
import styles from './DayNightToggle.module.css';

interface Props {
  mode: ProfileMode;
  onChange: (mode: ProfileMode) => void;
  professionalLabel: string;
  softSkillsLabel: string;
  ariaLabel: string;
}

export default function ProfileModeToggle({
  mode,
  onChange,
  professionalLabel,
  softSkillsLabel,
  ariaLabel,
}: Props) {
  return (
    <div className={styles.profileToggle} role="group" aria-label={ariaLabel}>
      <button
        type="button"
        className={`${styles.profileBtn} ${mode === 'professional' ? styles.profileActive : ''}`}
        onClick={() => onChange('professional')}
        aria-pressed={mode === 'professional'}
      >
        {professionalLabel}
      </button>
      <button
        type="button"
        className={`${styles.profileBtn} ${mode === 'softSkills' ? styles.profileActive : ''}`}
        onClick={() => onChange('softSkills')}
        aria-pressed={mode === 'softSkills'}
      >
        {softSkillsLabel}
      </button>
    </div>
  );
}
