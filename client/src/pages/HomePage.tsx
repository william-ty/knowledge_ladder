import { useCallback, useEffect, useMemo, useState } from 'react';
import { fetchLadder } from '../api';
import ContentModeToggle from '../components/ContentModeToggle';
import DetailPanel from '../components/DetailPanel';
import LanguageToggle from '../components/LanguageToggle';
import ProfileModeToggle from '../components/ProfileModeToggle';
import SkillGrid from '../components/SkillGrid';
import SoftSkillsView from '../components/SoftSkillsView';
import StrataLadder from '../components/StrataLadder';
import { useLocale } from '../i18n/LocaleContext';
import { localizeLadderData } from '../i18n/ladder';
import type { ContentMode, LadderData, ProfileMode, SelectedItem } from '../types';
import styles from './HomePage.module.css';

type ViewMode = 'strata' | 'grid';

const PROFILE_STORAGE_KEY = 'knowledge-ladder-profile';

function readStoredProfile(): ProfileMode {
  try {
    const stored = localStorage.getItem(PROFILE_STORAGE_KEY);
    if (stored === 'professional' || stored === 'softSkills') return stored;
    if (stored === 'personal') return 'softSkills';
  } catch {
    /* ignore */
  }
  return 'professional';
}

export default function HomePage() {
  const { locale, setLocale, t } = useLocale();
  const [profileMode, setProfileModeState] = useState<ProfileMode>(() => readStoredProfile());
  const [data, setData] = useState<LadderData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [view, setView] = useState<ViewMode>('strata');
  const [contentMode, setContentMode] = useState<ContentMode>('skills');
  const [selected, setSelected] = useState<SelectedItem | null>(null);
  const [hoveredSkillId, setHoveredSkillId] = useState<string | null>(null);
  const [hoveredConceptId, setHoveredConceptId] = useState<string | null>(null);

  const isProfessional = profileMode === 'professional';

  const setProfileMode = useCallback((mode: ProfileMode) => {
    setProfileModeState(mode);
    setSelected(null);
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, mode);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    if (!isProfessional) return;
    setData(null);
    setSelected(null);
    fetchLadder()
      .then((raw) => setData(localizeLadderData(raw, locale)))
      .catch((e) => setError(e.message));
  }, [locale, isProfessional]);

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

  if (isProfessional && error) {
    return (
      <div className={styles.page}>
        <p className={styles.error}>
          {t('errorPrefix')} {error}
        </p>
      </div>
    );
  }

  if (isProfessional && !data) {
    return (
      <div className={styles.page}>
        <p className={styles.loading}>{t('loading')}</p>
      </div>
    );
  }

  const ladderProps = data
    ? {
        data,
        contentMode,
        highlightedSkillIds,
        highlightedConceptIds,
        onSelect: handleSelect,
        onHoverSkill: setHoveredSkillId,
        onHoverConcept: setHoveredConceptId,
      }
    : null;

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>{t('siteTitle')}</h1>
          <p className={styles.subtitle}>
            {isProfessional ? t('subtitle') : t('subtitleSoftSkills')}
          </p>
        </div>
        <div className={styles.headerActions}>
          <ProfileModeToggle
            mode={profileMode}
            onChange={setProfileMode}
            professionalLabel={t('profileProfessional')}
            softSkillsLabel={t('profileSoftSkills')}
            ariaLabel={t('profileToggleLabel')}
          />
          {isProfessional && (
            <>
              <div className={styles.viewToggle} role="group" aria-label={t('viewToggleLabel')}>
                <button
                  type="button"
                  className={`${styles.viewBtn} ${view === 'strata' ? styles.viewActive : ''}`}
                  onClick={() => setView('strata')}
                  aria-pressed={view === 'strata'}
                >
                  {t('strata')}
                </button>
                <button
                  type="button"
                  className={`${styles.viewBtn} ${view === 'grid' ? styles.viewActive : ''}`}
                  onClick={() => setView('grid')}
                  aria-pressed={view === 'grid'}
                >
                  {t('grid')}
                </button>
              </div>
              <ContentModeToggle
                mode={contentMode}
                onChange={setContentMode}
                skillsLabel={t('skills')}
                conceptsLabel={t('concepts')}
                ariaLabel={t('contentToggleLabel')}
              />
            </>
          )}
          <LanguageToggle
            locale={locale}
            onChange={setLocale}
            labelFr={t('langFr')}
            labelEn={t('langEn')}
            ariaLabel={t('langToggle')}
          />
        </div>
      </header>

      <main className={styles.main}>
        {isProfessional && ladderProps ? (
          view === 'strata' ? (
            <StrataLadder {...ladderProps} />
          ) : (
            <SkillGrid {...ladderProps} />
          )
        ) : (
          <SoftSkillsView />
        )}
      </main>

      {isProfessional && data && (
        <DetailPanel
          selected={selected}
          data={data}
          onSelect={handleSelect}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}
