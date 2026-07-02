import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchLadder } from '../api';
import ConceptStratum from '../components/ConceptStratum';
import DayNightToggle from '../components/DayNightToggle';
import DetailPanel from '../components/DetailPanel';
import SkillGrid from '../components/SkillGrid';
import StrataLadder from '../components/StrataLadder';
import type { EmphasisMode, LadderData, SelectedItem } from '../types';
import styles from './HomePage.module.css';

type ViewMode = 'strata' | 'grid';

export default function HomePage() {
  const [data, setData] = useState<LadderData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [view, setView] = useState<ViewMode>('strata');
  const [emphasis, setEmphasis] = useState<EmphasisMode>('day');
  const [selected, setSelected] = useState<SelectedItem | null>(null);
  const [hoveredSkillId, setHoveredSkillId] = useState<string | null>(null);
  const [hoveredConceptId, setHoveredConceptId] = useState<string | null>(null);

  useEffect(() => {
    fetchLadder()
      .then(setData)
      .catch((e) => setError(e.message));
  }, []);

  const highlightedSkillIds = useMemo(() => {
    const ids = new Set<string>();
    if (hoveredSkillId) ids.add(hoveredSkillId);
    if (hoveredConceptId && data) {
      const concept = data.concepts.find((c) => c.id === hoveredConceptId);
      concept?.relatedSkillIds.forEach((id) => ids.add(id));
    }
    if (selected?.type === 'concept') {
      selected.item.relatedSkillIds.forEach((id) => ids.add(id));
    }
    return ids;
  }, [hoveredSkillId, hoveredConceptId, selected, data]);

  const highlightedConceptIds = useMemo(() => {
    const ids = new Set<string>();
    if (hoveredConceptId) ids.add(hoveredConceptId);
    if (hoveredSkillId && data) {
      const skill = data.skills.find((s) => s.id === hoveredSkillId);
      skill?.relatedConceptIds.forEach((id) => ids.add(id));
    }
    if (selected?.type === 'skill') {
      selected.item.relatedConceptIds.forEach((id) => ids.add(id));
    }
    return ids;
  }, [hoveredConceptId, hoveredSkillId, selected, data]);

  const handleSelect = useCallback((item: SelectedItem) => {
    setSelected(item);
  }, []);

  if (error) {
    return (
      <div className={styles.page}>
        <p className={styles.error}>Erreur : {error}</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className={styles.page}>
        <p className={styles.loading}>Chargement…</p>
      </div>
    );
  }

  const skillProps = {
    data,
    emphasis,
    highlightedSkillIds,
    onSelect: handleSelect,
    onHoverSkill: setHoveredSkillId,
  };

  return (
    <div className={`${styles.page} ${emphasis === 'night' ? styles.nightEmphasis : ''}`}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Knowledge Ladder</h1>
          <p className={styles.subtitle}>
            William Trahay — Full Stack & Tech Lead · flux besoin → conception → dev → tests → infra → IA.
          </p>
        </div>
        <div className={styles.headerActions}>
          <div className={styles.viewToggle} role="group" aria-label="Mode d'affichage">
            <button
              type="button"
              className={`${styles.viewBtn} ${view === 'strata' ? styles.viewActive : ''}`}
              onClick={() => setView('strata')}
              aria-pressed={view === 'strata'}
            >
              Strates
            </button>
            <button
              type="button"
              className={`${styles.viewBtn} ${view === 'grid' ? styles.viewActive : ''}`}
              onClick={() => setView('grid')}
              aria-pressed={view === 'grid'}
            >
              Grille
            </button>
          </div>
          <DayNightToggle mode={emphasis} onChange={setEmphasis} />
          <Link to="/admin" className={styles.adminLink}>
            Admin
          </Link>
        </div>
      </header>

      <main className={styles.main}>
        {view === 'strata' ? (
          <>
            <StrataLadder {...skillProps} />
            <ConceptStratum
              concepts={data.concepts}
              emphasis={emphasis}
              highlightedConceptIds={highlightedConceptIds}
              onSelect={handleSelect}
              onHoverConcept={setHoveredConceptId}
            />
          </>
        ) : (
          <div className={styles.gridLayout}>
            <section className={styles.skillsSection}>
              <SkillGrid {...skillProps} />
            </section>
            <section className={styles.conceptsSection}>
              <ConceptStratum
                concepts={data.concepts}
                emphasis={emphasis}
                highlightedConceptIds={highlightedConceptIds}
                onSelect={handleSelect}
                onHoverConcept={setHoveredConceptId}
              />
            </section>
          </div>
        )}
      </main>

      <DetailPanel
        selected={selected}
        data={data}
        onSelect={handleSelect}
        onClose={() => setSelected(null)}
      />
    </div>
  );
}
