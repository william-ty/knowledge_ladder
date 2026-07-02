import type { Phase } from '../types';
import styles from './FluxTimeline.module.css';

interface Props {
  phases: Phase[];
  activePhaseId?: string | null;
}

export default function FluxTimeline({ phases, activePhaseId }: Props) {
  const sorted = [...phases].sort((a, b) => a.order - b.order);

  return (
    <nav className={styles.ladderRail} aria-label="Flux vertical du cycle de vie">
      <ol className={styles.steps}>
        {sorted.map((phase, i) => (
          <li
            key={phase.id}
            className={`${styles.step} ${activePhaseId === phase.id ? styles.stepActive : ''}`}
          >
            <div className={styles.stepMarker}>
              <span className={styles.stepNum}>{String(phase.order).padStart(2, '0')}</span>
            </div>
            <div className={styles.stepContent}>
              <span className={styles.stepLabel}>{phase.label}</span>
            </div>
            {i < sorted.length - 1 && <span className={styles.verticalConnector} aria-hidden />}
          </li>
        ))}
      </ol>
    </nav>
  );
}
