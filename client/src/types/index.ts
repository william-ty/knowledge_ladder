export interface Phase {
  id: string;
  label: string;
  order: number;
}

export interface Layer {
  id: string;
  label: string;
  order: number;
}

export interface Skill {
  id: string;
  title: string;
  description: string;
  docUrl: string;
  phaseId: string;
  layerId: string;
  relatedConceptIds: string[];
}

export interface Concept {
  id: string;
  title: string;
  description: string;
  docUrl: string;
  order: number;
  category: string;
  relatedSkillIds: string[];
}

export interface LadderData {
  phases: Phase[];
  layers: Layer[];
  skills: Skill[];
  concepts: Concept[];
}

export type SelectedItem =
  | { type: 'skill'; item: Skill }
  | { type: 'concept'; item: Concept };

export type ContentMode = 'skills' | 'concepts';

export type ProfileMode = 'professional' | 'softSkills';

/** @deprecated Use ContentMode */
export type EmphasisMode = 'day' | 'night';

export const CONCEPT_CATEGORIES = [
  'async',
  'architecture',
  'data',
  'resilience',
  'observability',
  'security',
  'general',
] as const;
