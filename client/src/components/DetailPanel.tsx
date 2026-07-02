import type { Concept, LadderData, SelectedItem, Skill } from '../types';
import styles from './DetailPanel.module.css';

interface Props {
  selected: SelectedItem | null;
  data: LadderData;
  onSelect: (item: SelectedItem) => void;
  onClose: () => void;
}

export default function DetailPanel({ selected, data, onSelect, onClose }: Props) {
  if (!selected) return null;

  const { type, item } = selected;
  const related =
    type === 'skill'
      ? item.relatedConceptIds
          .map((id) => data.concepts.find((c) => c.id === id))
          .filter(Boolean) as Concept[]
      : item.relatedSkillIds
          .map((id) => data.skills.find((s) => s.id === id))
          .filter(Boolean) as Skill[];

  return (
    <div className={styles.overlay} onClick={onClose} role="presentation">
      <aside
        className={styles.panel}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-labelledby="detail-title"
      >
        <button type="button" className={styles.close} onClick={onClose} aria-label="Fermer">
          ×
        </button>
        <span className={styles.badge}>{type === 'skill' ? 'Compétence' : 'Concept'}</span>
        <h2 id="detail-title" className={styles.title}>
          {item.title}
        </h2>
        <p className={styles.description}>{item.description}</p>
        {item.docUrl && (
          <a href={item.docUrl} target="_blank" rel="noopener noreferrer" className={styles.link}>
            Documentation →
          </a>
        )}
        {related.length > 0 && (
          <div className={styles.related}>
            <h3 className={styles.relatedTitle}>
              {type === 'skill' ? 'Concepts liés' : 'Compétences liées'}
            </h3>
            <ul className={styles.relatedList}>
              {related.map((rel) => (
                <li key={rel.id}>
                  <button
                    type="button"
                    className={styles.relatedBtn}
                    onClick={() =>
                      onSelect(
                        type === 'skill'
                          ? { type: 'concept', item: rel as Concept }
                          : { type: 'skill', item: rel as Skill }
                      )
                    }
                  >
                    {rel.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </aside>
    </div>
  );
}
