import { useState } from 'react';
import type { EmphasisMode, LadderData, Layer, SelectedItem, Skill } from '../types';
import styles from './StrataLadder.module.css';

interface Props {
  data: LadderData;
  emphasis: EmphasisMode;
  highlightedSkillIds: Set<string>;
  onSelect: (item: SelectedItem) => void;
  onHoverSkill: (skillId: string | null) => void;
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
  emphasis,
  highlightedSkillIds,
  onSelect,
  onHoverSkill,
}: Props) {
  const phases = [...data.phases].sort((a, b) => a.order - b.order);
  const layers = [...data.layers].sort((a, b) => a.order - b.order);
  const [hoveredPhaseId, setHoveredPhaseId] = useState<string | null>(null);

  function skillsForPhase(phaseId: string): Skill[] {
    return data.skills.filter((s) => s.phaseId === phaseId);
  }

  function skillsByLayer(phaseId: string): { layer: Layer; skills: Skill[] }[] {
    return layers
      .map((layer) => ({
        layer,
        skills: data.skills.filter((s) => s.phaseId === phaseId && s.layerId === layer.id),
      }))
      .filter((g) => g.skills.length > 0);
  }

  const activePhases = phases.filter((p) => skillsForPhase(p.id).length > 0);
  const dimmed = emphasis === 'night';

  return (
    <div className={`${styles.wrap} ${dimmed ? styles.dimmed : ''}`}>
      <ol className={styles.ladder} aria-label="Échelle verticale du cycle de vie">
        {activePhases.map((phase, index) => {
          const groups = skillsByLayer(phase.id);
          const isActive = hoveredPhaseId === phase.id;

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
                  <span className={styles.rungCount}>{skillsForPhase(phase.id).length} compétences</span>
                </header>

                <div className={styles.layerGroups}>
                  {groups.map(({ layer, skills }) => (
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
                  ))}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
