import { FormEvent, useEffect, useState } from 'react';
import type { Concept, Layer, Phase, Skill } from '../types';
import styles from './AdminForm.module.css';

interface SkillFormProps {
  phases: Phase[];
  layers: Layer[];
  concepts: Concept[];
  initial?: Skill | null;
  onSubmit: (data: Omit<Skill, 'id'> & { id?: string }) => Promise<void>;
  onCancel: () => void;
}

export function SkillForm({ phases, layers, concepts, initial, onSubmit, onCancel }: SkillFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [docUrl, setDocUrl] = useState('');
  const [phaseId, setPhaseId] = useState('');
  const [layerId, setLayerId] = useState('');
  const [relatedConceptIds, setRelatedConceptIds] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (initial) {
      setTitle(initial.title);
      setDescription(initial.description);
      setDocUrl(initial.docUrl);
      setPhaseId(initial.phaseId);
      setLayerId(initial.layerId);
      setRelatedConceptIds(initial.relatedConceptIds);
    } else {
      setPhaseId(phases[0]?.id || '');
      setLayerId(layers[0]?.id || '');
    }
  }, [initial, phases, layers]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await onSubmit({
        ...(initial ? { id: initial.id } : {}),
        title,
        description,
        docUrl,
        phaseId,
        layerId,
        relatedConceptIds,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur');
    } finally {
      setSaving(false);
    }
  }

  function toggleConcept(id: string) {
    setRelatedConceptIds((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h3 className={styles.formTitle}>{initial ? 'Modifier skill' : 'Ajouter skill'}</h3>
      {error && <p className={styles.error}>{error}</p>}
      <label className={styles.label}>
        Titre
        <input value={title} onChange={(e) => setTitle(e.target.value)} required className={styles.input} />
      </label>
      <label className={styles.label}>
        Description (une phrase)
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          rows={2}
          className={styles.textarea}
        />
      </label>
      <label className={styles.label}>
        Lien documentation
        <input
          type="url"
          value={docUrl}
          onChange={(e) => setDocUrl(e.target.value)}
          placeholder="https://..."
          className={styles.input}
        />
      </label>
      <div className={styles.row}>
        <label className={styles.label}>
          Phase
          <select value={phaseId} onChange={(e) => setPhaseId(e.target.value)} required className={styles.select}>
            {phases.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
        </label>
        <label className={styles.label}>
          Couche
          <select value={layerId} onChange={(e) => setLayerId(e.target.value)} required className={styles.select}>
            {layers.map((l) => (
              <option key={l.id} value={l.id}>
                {l.label}
              </option>
            ))}
          </select>
        </label>
      </div>
      {concepts.length > 0 && (
        <fieldset className={styles.fieldset}>
          <legend>Concepts liés</legend>
          <div className={styles.checkboxes}>
            {concepts.map((c) => (
              <label key={c.id} className={styles.checkbox}>
                <input
                  type="checkbox"
                  checked={relatedConceptIds.includes(c.id)}
                  onChange={() => toggleConcept(c.id)}
                />
                {c.title}
              </label>
            ))}
          </div>
        </fieldset>
      )}
      <div className={styles.actions}>
        <button type="button" onClick={onCancel} className={styles.cancelBtn}>
          Annuler
        </button>
        <button type="submit" disabled={saving} className={styles.submitBtn}>
          {saving ? 'Enregistrement…' : 'Enregistrer'}
        </button>
      </div>
    </form>
  );
}

interface ConceptFormProps {
  skills: Skill[];
  initial?: Concept | null;
  onSubmit: (data: Omit<Concept, 'id'> & { id?: string }) => Promise<void>;
  onCancel: () => void;
}

export function ConceptForm({ skills, initial, onSubmit, onCancel }: ConceptFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [docUrl, setDocUrl] = useState('');
  const [order, setOrder] = useState(1);
  const [category, setCategory] = useState('general');
  const [relatedSkillIds, setRelatedSkillIds] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (initial) {
      setTitle(initial.title);
      setDescription(initial.description);
      setDocUrl(initial.docUrl);
      setOrder(initial.order);
      setCategory(initial.category);
      setRelatedSkillIds(initial.relatedSkillIds);
    }
  }, [initial]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await onSubmit({
        ...(initial ? { id: initial.id } : {}),
        title,
        description,
        docUrl,
        order,
        category,
        relatedSkillIds,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur');
    } finally {
      setSaving(false);
    }
  }

  function toggleSkill(id: string) {
    setRelatedSkillIds((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h3 className={styles.formTitle}>{initial ? 'Modifier concept' : 'Ajouter concept'}</h3>
      {error && <p className={styles.error}>{error}</p>}
      <label className={styles.label}>
        Titre
        <input value={title} onChange={(e) => setTitle(e.target.value)} required className={styles.input} />
      </label>
      <label className={styles.label}>
        Description (une phrase)
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          rows={2}
          className={styles.textarea}
        />
      </label>
      <label className={styles.label}>
        Lien documentation
        <input
          type="url"
          value={docUrl}
          onChange={(e) => setDocUrl(e.target.value)}
          placeholder="https://..."
          className={styles.input}
        />
      </label>
      <div className={styles.row}>
        <label className={styles.label}>
          Ordre
          <input
            type="number"
            value={order}
            onChange={(e) => setOrder(Number(e.target.value))}
            min={1}
            className={styles.input}
          />
        </label>
        <label className={styles.label}>
          Catégorie
          <input value={category} onChange={(e) => setCategory(e.target.value)} className={styles.input} />
        </label>
      </div>
      {skills.length > 0 && (
        <fieldset className={styles.fieldset}>
          <legend>Compétences liées</legend>
          <div className={styles.checkboxes}>
            {skills.map((s) => (
              <label key={s.id} className={styles.checkbox}>
                <input
                  type="checkbox"
                  checked={relatedSkillIds.includes(s.id)}
                  onChange={() => toggleSkill(s.id)}
                />
                {s.title}
              </label>
            ))}
          </div>
        </fieldset>
      )}
      <div className={styles.actions}>
        <button type="button" onClick={onCancel} className={styles.cancelBtn}>
          Annuler
        </button>
        <button type="submit" disabled={saving} className={styles.submitBtn}>
          {saving ? 'Enregistrement…' : 'Enregistrer'}
        </button>
      </div>
    </form>
  );
}
