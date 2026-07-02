import type { Concept, EmphasisMode, SelectedItem } from '../types';
import styles from './ConceptLadder.module.css';

interface Props {
  concepts: Concept[];
  emphasis: EmphasisMode;
  highlightedConceptIds: Set<string>;
  onSelect: (item: SelectedItem) => void;
  onHoverConcept: (conceptId: string | null) => void;
}

export default function ConceptLadder({
  concepts,
  emphasis,
  highlightedConceptIds,
  onSelect,
  onHoverConcept,
}: Props) {
  const sorted = [...concepts].sort((a, b) => a.order - b.order);
  const dimmed = emphasis === 'day';

  return (
    <div className={`${styles.ladder} ${dimmed ? styles.dimmed : ''}`}>
      <h2 className={styles.title}>Concepts</h2>
      <div className={styles.rail}>
        <div className={styles.line} aria-hidden />
        {sorted.map((concept, i) => (
          <button
            key={concept.id}
            type="button"
            className={`${styles.rung} ${
              highlightedConceptIds.has(concept.id) ? styles.highlighted : ''
            }`}
            onClick={() => onSelect({ type: 'concept', item: concept })}
            onMouseEnter={() => onHoverConcept(concept.id)}
            onMouseLeave={() => onHoverConcept(null)}
            style={{ animationDelay: `${i * 40}ms` }}
          >
            <span className={styles.dot} aria-hidden />
            <span className={styles.rungContent}>
              <span className={styles.rungTitle}>{concept.title}</span>
              <span className={styles.rungCategory}>{concept.category}</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
