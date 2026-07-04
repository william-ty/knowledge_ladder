import { readFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const enPath = join(dirname(fileURLToPath(import.meta.url)), '..', 'data', 'i18n', 'en.json');

let cache = null;

export function loadEnCatalog() {
  if (!cache) {
    cache = JSON.parse(readFileSync(enPath, 'utf8'));
  }
  return cache;
}

export function localizeLadder(data, lang) {
  if (lang !== 'en') return data;
  const en = loadEnCatalog();

  return {
    ...data,
    phases: data.phases.map((p) => ({
      ...p,
      label: en.phases[p.id] || p.label,
    })),
    layers: data.layers.map((l) => ({
      ...l,
      label: en.layers[l.id] || l.label,
    })),
    skills: data.skills.map((s) => {
      const t = en.skills[s.id];
      if (!t) return s;
      return { ...s, title: t.title || s.title, description: t.description || s.description };
    }),
    concepts: data.concepts.map((c) => {
      const t = en.concepts[c.id];
      if (!t) return c;
      return {
        ...c,
        title: t.title || c.title,
        description: t.description || c.description,
        category: t.category || en.categories[c.category] || c.category,
      };
    }),
  };
}
