import type { EmphasisMode, LadderData, SelectedItem, Skill } from '../types';
import styles from './SkillGrid.module.css';

interface Props {
  data: LadderData;
  emphasis: EmphasisMode;
  highlightedSkillIds: Set<string>;
  onSelect: (item: SelectedItem) => void;
  onHoverSkill: (skillId: string | null) => void;
}

export default function SkillGrid({
  data,
  emphasis,
  highlightedSkillIds,
  onSelect,
  onHoverSkill,
}: Props) {
  const phases = [...data.phases].sort((a, b) => a.order - b.order);
  const layers = [...data.layers].sort((a, b) => a.order - b.order);

  function skillsFor(phaseId: string, layerId: string): Skill[] {
    return data.skills.filter((s) => s.phaseId === phaseId && s.layerId === layerId);
  }

  const dimmed = emphasis === 'night';

  return (
    <div className={`${styles.gridWrap} ${dimmed ? styles.dimmed : ''}`}>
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
              return (
                <div key={`${phase.id}-${layer.id}`} className={styles.cell}>
                  {cellSkills.length === 0 ? (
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
