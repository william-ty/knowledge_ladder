import type { LadderData } from '../types';
import type { Locale } from './ui';
import enCatalog from './en.ladder.json';

type EnCatalog = typeof enCatalog;

export function localizeLadderData(data: LadderData, locale: Locale): LadderData {
  if (locale !== 'en') return data;
  const en = enCatalog as EnCatalog;

  return {
    ...data,
    phases: data.phases.map((p) => ({
      ...p,
      label: en.phases[p.id as keyof typeof en.phases] || p.label,
    })),
    layers: data.layers.map((l) => ({
      ...l,
      label: en.layers[l.id as keyof typeof en.layers] || l.label,
    })),
    skills: data.skills.map((s) => {
      const t = en.skills[s.id as keyof typeof en.skills];
      if (!t) return s;
      return { ...s, title: t.title || s.title, description: t.description || s.description };
    }),
    concepts: data.concepts.map((c) => {
      const t = en.concepts[c.id as keyof typeof en.concepts];
      if (!t) return c;
      return {
        ...c,
        title: t.title || c.title,
        description: t.description || c.description,
        category: t.category || en.categories[c.category as keyof typeof en.categories] || c.category,
      };
    }),
  };
}
