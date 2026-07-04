import { useMemo, useState } from 'react';
import { useT } from '../i18n/LocaleContext';
import type { ContentMode, LadderData, SelectedItem } from '../types';
import { conceptsForPhaseLayer, countConceptsForPhase, placeConcepts } from '../utils/conceptPlacement';
import styles from './StrataLadder.module.css';
interface Props {
  data: LadderData;
  contentMode: ContentMode;
  highlightedSkillIds: Set<string>;
  highlightedConceptIds: Set<string>;
  onSelect: (item: SelectedItem) => void;
  onHoverSkill: (skillId: string | null) => void;
  onHoverConcept: (conceptId: string | null) => void;
}

const LAYER_TONES: Record<string, string> = {
  product: '#e8dfd0',
  frontend: '#d4e4ed',
  mobile: '#dce8d4',
  backend: '#e8dce4',
  data: '#d8d4e8',
  infra: '#e8e0d4',
  'ai-ml': '#d4e8e4',
  tools: '#ede8d4',
};

export default function StrataLadder({
  data,
  contentMode,
  highlightedSkillIds,
  highlightedConceptIds,
  onSelect,
  onHoverSkill,
  onHoverConcept,
}: Props) {
  const t = useT();
  const phases = [...data.phases].sort((a, b) => a.order - b.order);
  const layers = [...data.layers].sort((a, b) => a.order - b.order);
  const [hoveredPhaseId, setHoveredPhaseId] = useState<string | null>(null);
  const isConcepts = contentMode === 'concepts';

  const placedConcepts = useMemo(() => placeConcepts(data), [data]);

  function skillsForPhase(phaseId: string) {
    return data.skills.filter((skill) => skill.phaseId === phaseId);
  }

  function layerGroupsForPhase(phaseId: string) {
    return layers.map((layer) => ({
      layer,
      skills: data.skills.filter((skill) => skill.phaseId === phaseId && skill.layerId === layer.id),
      concepts: conceptsForPhaseLayer(placedConcepts, phaseId, layer.id),
    }));
  }

  const activePhases = phases;
  return (
    <div className={`${styles.wrap} ${isConcepts ? styles.conceptsMode : ''}`}>
      <ol
        className={styles.ladder}
        aria-label={isConcepts ? t('ladderConcepts') : t('ladderSkills')}
      >
        {activePhases.map((phase, index) => {
          const isActive = hoveredPhaseId === phase.id;
          const count = isConcepts
            ? countConceptsForPhase(placedConcepts, phase.id)
            : skillsForPhase(phase.id).length;
          const groups = layerGroupsForPhase(phase.id).filter((group) =>
            isConcepts ? group.concepts.length > 0 : group.skills.length > 0,
          );

          return (
            <li
              key={phase.id}
              className={`${styles.rung} ${isActive ? styles.rungActive : ''}`}
              onMouseEnter={() => setHoveredPhaseId(phase.id)}
              onMouseLeave={() => setHoveredPhaseId(null)}
            >
              <div className={styles.rungAxis}>
                <span className={styles.rungMarker}>{String(phase.order).padStart(2, '0')}</span>
                {index < activePhases.length - 1 && <span className={styles.rungLine} aria-hidden />}
              </div>

              <div className={styles.rungBody}>
                <header className={styles.rungHeader}>
                  <h2 className={styles.rungTitle}>{phase.label}</h2>
                  <span className={styles.rungCount}>
                    {count} {isConcepts ? t('conceptsCount') : t('skillsCount')}
                  </span>
                </header>

                <div className={styles.layerGroups}>
                  {groups.length === 0 ? (
                    <p className={styles.emptyPhase}>{t('emptyPhase')}</p>
                  ) : isConcepts ? (
                    groups.map(({ layer, concepts }) => (
                      <div
                        key={layer.id}
                        className={styles.layerGroup}
                        style={{
                          borderLeftColor: LAYER_TONES[layer.id] || '#ccc',
                          background: `linear-gradient(90deg, ${LAYER_TONES[layer.id] || '#eee'}66 0%, transparent 70%)`,
                        }}
                      >
                        <span className={styles.layerLabel}>{layer.label}</span>
                        <div className={styles.chips}>
                          {concepts.map((concept) => (
                            <button
                              key={concept.id}
                              type="button"
                              className={`${styles.conceptNode} ${
                                highlightedConceptIds.has(concept.id) ? styles.highlighted : ''
                              }`}
                              onClick={() => onSelect({ type: 'concept', item: concept })}
                              onMouseEnter={() => onHoverConcept(concept.id)}
                              onMouseLeave={() => onHoverConcept(null)}
                            >
                              <span className={styles.conceptTitle}>{concept.title}</span>
                              <span className={styles.conceptCat}>{concept.category}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    ))
                  ) : (
                    groups.map(({ layer, skills }) => (
                      <div
                        key={layer.id}
                        className={styles.layerGroup}
                        style={{
                          borderLeftColor: LAYER_TONES[layer.id] || '#ccc',
                          background: `linear-gradient(90deg, ${LAYER_TONES[layer.id] || '#eee'}66 0%, transparent 70%)`,
                        }}
                      >
                        <span className={styles.layerLabel}>{layer.label}</span>
                        <div className={styles.chips}>
                          {skills.map((skill) => (
                            <button
                              key={skill.id}
                              type="button"
                              className={`${styles.skillNode} ${
                                highlightedSkillIds.has(skill.id) ? styles.highlighted : ''
                              }`}
                              onClick={() => onSelect({ type: 'skill', item: skill })}
                              onMouseEnter={() => onHoverSkill(skill.id)}
                              onMouseLeave={() => onHoverSkill(null)}
                            >
                              {skill.title}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))
                  )}
                </div>              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
