import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  checkAuth,
  createConcept,
  createSkill,
  deleteConcept,
  deleteSkill,
  fetchLadder,
  logout,
  updateConcept,
  updateSkill,
} from '../api';
import { ConceptForm, SkillForm } from '../admin/AdminForms';
import LanguageToggle from '../components/LanguageToggle';
import { useLocale } from '../i18n/LocaleContext';
import type { Concept, LadderData, Skill } from '../types';
import styles from './AdminPage.module.css';

type Tab = 'skills' | 'concepts';

export default function AdminPage() {
  const { locale, setLocale, t } = useLocale();
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [data, setData] = useState<LadderData | null>(null);
  const [tab, setTab] = useState<Tab>('skills');
  const [search, setSearch] = useState('');
  const [editingSkill, setEditingSkill] = useState<Skill | 'new' | null>(null);
  const [editingConcept, setEditingConcept] = useState<Concept | 'new' | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    checkAuth()
      .then((r) => {
        if (!r.authenticated) navigate('/admin/login');
        else setAuthenticated(true);
      })
      .catch(() => navigate('/admin/login'));
  }, [navigate]);

  useEffect(() => {
    if (authenticated) {
      fetchLadder().then(setData).catch(console.error);
    }
  }, [authenticated]);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  }

  async function reload() {
    const fresh = await fetchLadder();
    setData(fresh);
  }

  async function handleLogout() {
    await logout();
    navigate('/admin/login');
  }

  if (authenticated === null || !data) {
    return (
      <div className={styles.page}>
        <p className={styles.loading}>{t('loading')}</p>
      </div>
    );
  }

  const phaseLabel = (id: string) => data.phases.find((p) => p.id === id)?.label || id;
  const layerLabel = (id: string) => data.layers.find((l) => l.id === id)?.label || id;

  const filteredSkills = data.skills.filter(
    (s) =>
      s.title.toLowerCase().includes(search.toLowerCase()) ||
      phaseLabel(s.phaseId).toLowerCase().includes(search.toLowerCase()) ||
      layerLabel(s.layerId).toLowerCase().includes(search.toLowerCase())
  );

  const filteredConcepts = data.concepts.filter(
    (c) =>
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>{t('adminTitle')}</h1>
          <Link to="/" className={styles.backLink}>
            {t('adminBack')}
          </Link>
        </div>
        <div className={styles.headerActions}>
          <LanguageToggle
            locale={locale}
            onChange={setLocale}
            labelFr={t('langFr')}
            labelEn={t('langEn')}
            ariaLabel={t('langToggle')}
          />
          <button type="button" onClick={handleLogout} className={styles.logoutBtn}>
            {t('adminLogout')}
          </button>
        </div>
      </header>

      <div className={styles.tabs}>
        <button
          type="button"
          className={`${styles.tab} ${tab === 'skills' ? styles.tabActive : ''}`}
          onClick={() => {
            setTab('skills');
            setEditingConcept(null);
          }}
        >
          Skills ({data.skills.length})
        </button>
        <button
          type="button"
          className={`${styles.tab} ${tab === 'concepts' ? styles.tabActive : ''}`}
          onClick={() => {
            setTab('concepts');
            setEditingSkill(null);
          }}
        >
          Concepts ({data.concepts.length})
        </button>
      </div>

      <div className={styles.toolbar}>
        <button
          type="button"
          className={styles.addBtn}
          onClick={() =>
            tab === 'skills' ? setEditingSkill('new') : setEditingConcept('new')
          }
        >
          {t('adminAdd')}
        </button>
        <input
          type="search"
          placeholder={t('adminSearch')}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={styles.search}
        />
      </div>

      {tab === 'skills' && editingSkill !== null && (
        <SkillForm
          phases={data.phases}
          layers={data.layers}
          concepts={data.concepts}
          initial={editingSkill === 'new' ? null : editingSkill}
          onCancel={() => setEditingSkill(null)}
          onSubmit={async (payload) => {
            if (editingSkill === 'new') {
              await createSkill(payload);
              showToast('Skill créé');
            } else {
              await updateSkill(editingSkill.id, payload);
              showToast('Skill mis à jour');
            }
            setEditingSkill(null);
            await reload();
          }}
        />
      )}

      {tab === 'concepts' && editingConcept !== null && (
        <ConceptForm
          skills={data.skills}
          initial={editingConcept === 'new' ? null : editingConcept}
          onCancel={() => setEditingConcept(null)}
          onSubmit={async (payload) => {
            if (editingConcept === 'new') {
              await createConcept(payload);
              showToast('Concept créé');
            } else {
              await updateConcept(editingConcept.id, payload);
              showToast('Concept mis à jour');
            }
            setEditingConcept(null);
            await reload();
          }}
        />
      )}

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              {tab === 'skills' ? (
                <>
                  <th>{t('adminTitleCol')}</th>
                  <th>{t('adminPhaseCol')}</th>
                  <th>{t('adminLayerCol')}</th>
                  <th>{t('adminActionsCol')}</th>
                </>
              ) : (
                <>
                  <th>{t('adminTitleCol')}</th>
                  <th>{t('adminCategoryCol')}</th>
                  <th>{t('adminOrderCol')}</th>
                  <th>{t('adminActionsCol')}</th>
                </>
              )}
            </tr>
          </thead>
          <tbody>
            {tab === 'skills'
              ? filteredSkills.map((skill) => (
                  <tr key={skill.id}>
                    <td>{skill.title}</td>
                    <td>{phaseLabel(skill.phaseId)}</td>
                    <td>{layerLabel(skill.layerId)}</td>
                    <td className={styles.actions}>
                      <button
                        type="button"
                        onClick={() => setEditingSkill(skill)}
                        className={styles.editBtn}
                      >
                        {t('adminEdit')}
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          if (!confirm(`Supprimer « ${skill.title} » ?`)) return;
                          await deleteSkill(skill.id);
                          showToast('Skill supprimé');
                          await reload();
                        }}
                        className={styles.deleteBtn}
                      >
                        {t('adminDelete')}
                      </button>
                    </td>
                  </tr>
                ))
              : filteredConcepts.map((concept) => (
                  <tr key={concept.id}>
                    <td>{concept.title}</td>
                    <td>{concept.category}</td>
                    <td>{concept.order}</td>
                    <td className={styles.actions}>
                      <button
                        type="button"
                        onClick={() => setEditingConcept(concept)}
                        className={styles.editBtn}
                      >
                        {t('adminEdit')}
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          if (!confirm(`Supprimer « ${concept.title} » ?`)) return;
                          await deleteConcept(concept.id);
                          showToast('Concept supprimé');
                          await reload();
                        }}
                        className={styles.deleteBtn}
                      >
                        {t('adminDelete')}
                      </button>
                    </td>
                  </tr>
                ))}
          </tbody>
        </table>
      </div>

      {toast && <div className={styles.toast}>{toast}</div>}
    </div>
  );
}
