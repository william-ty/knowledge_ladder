import type { Concept, EmphasisMode, SelectedItem } from '../types';
import styles from './ConceptStratum.module.css';

interface Props {
  concepts: Concept[];
  emphasis: EmphasisMode;
  highlightedConceptIds: Set<string>;
  onSelect: (item: SelectedItem) => void;
  onHoverConcept: (conceptId: string | null) => void;
}

export default function ConceptStratum({
  concepts,
  emphasis,
  highlightedConceptIds,
  onSelect,
  onHoverConcept,
}: Props) {
  const sorted = [...concepts].sort((a, b) => a.order - b.order);
  const dimmed = emphasis === 'day';

  return (
    <section className={`${styles.stratum} ${dimmed ? styles.dimmed : ''}`}>
      <div className={styles.header}>
        <h2 className={styles.title}>Concepts transversaux</h2>
        <p className={styles.subtitle}>Patterns qui traversent toutes les strates</p>
      </div>
      <div className={styles.rail}>
        {sorted.map((concept) => (
          <button
            key={concept.id}
            type="button"
            className={`${styles.chip} ${
              highlightedConceptIds.has(concept.id) ? styles.highlighted : ''
            }`}
            onClick={() => onSelect({ type: 'concept', item: concept })}
            onMouseEnter={() => onHoverConcept(concept.id)}
            onMouseLeave={() => onHoverConcept(null)}
          >
            <span className={styles.chipTitle}>{concept.title}</span>
            <span className={styles.chipCat}>{concept.category}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
