import { useMemo } from 'react';
import type { ContentMode, LadderData, SelectedItem } from '../types';
import { conceptsForPhaseLayer, placeConcepts } from '../utils/conceptPlacement';
import styles from './SkillGrid.module.css';

interface Props {
  data: LadderData;
  contentMode: ContentMode;
  highlightedSkillIds: Set<string>;
  highlightedConceptIds: Set<string>;
  onSelect: (item: SelectedItem) => void;
  onHoverSkill: (skillId: string | null) => void;
  onHoverConcept: (conceptId: string | null) => void;
}

export default function SkillGrid({
  data,
  contentMode,
  highlightedSkillIds,
  highlightedConceptIds,
  onSelect,
  onHoverSkill,
  onHoverConcept,
}: Props) {
  const phases = [...data.phases].sort((a, b) => a.order - b.order);
  const layers = [...data.layers].sort((a, b) => a.order - b.order);
  const isConcepts = contentMode === 'concepts';
  const placedConcepts = useMemo(() => placeConcepts(data), [data]);

  function skillsFor(phaseId: string, layerId: string) {
    return data.skills.filter((skill) => skill.phaseId === phaseId && skill.layerId === layerId);
  }

  return (
    <div className={`${styles.gridWrap} ${isConcepts ? styles.conceptsMode : ''}`}>
      <div
        className={styles.grid}
        style={{ gridTemplateColumns: `140px repeat(${phases.length}, minmax(120px, 1fr))` }}
      >
        <div className={styles.corner} />
        {phases.map((phase) => (
          <div key={phase.id} className={styles.phaseHeader}>
            {phase.label}
          </div>
        ))}

        {layers.map((layer) => (
          <div key={layer.id} className={styles.row}>
            <div className={styles.layerLabel}>{layer.label}</div>
            {phases.map((phase) => {
              const cellSkills = skillsFor(phase.id, layer.id);
              const cellConcepts = conceptsForPhaseLayer(placedConcepts, phase.id, layer.id);

              return (
                <div key={`${phase.id}-${layer.id}`} className={styles.cell}>
                  {isConcepts ? (
                    cellConcepts.length === 0 ? (
                      <span className={styles.empty}>—</span>
                    ) : (
                      cellConcepts.map((concept) => (
                        <button
                          key={concept.id}
                          type="button"
                          className={`${styles.conceptChip} ${
                            highlightedConceptIds.has(concept.id) ? styles.highlighted : ''
                          }`}
                          onClick={() => onSelect({ type: 'concept', item: concept })}
                          onMouseEnter={() => onHoverConcept(concept.id)}
                          onMouseLeave={() => onHoverConcept(null)}
                        >
                          {concept.title}
                        </button>
                      ))
                    )
                  ) : cellSkills.length === 0 ? (
                    <span className={styles.empty}>—</span>
                  ) : (
                    cellSkills.map((skill) => (
                      <button
                        key={skill.id}
                        type="button"
                        className={`${styles.skillChip} ${
                          highlightedSkillIds.has(skill.id) ? styles.highlighted : ''
                        }`}
                        onClick={() => onSelect({ type: 'skill', item: skill })}
                        onMouseEnter={() => onHoverSkill(skill.id)}
                        onMouseLeave={() => onHoverSkill(null)}
                      >
                        {skill.title}
                      </button>
                    ))
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
