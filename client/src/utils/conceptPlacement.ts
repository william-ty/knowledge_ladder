import type { Concept, LadderData, Skill } from '../types';

export interface PlacedConcept {
  concept: Concept;
  phaseId: string;
  layerId: string;
}

const CATEGORY_LAYER: Record<string, string> = {
  architecture: 'backend',
  data: 'data',
  frontend: 'frontend',
  quality: 'backend',
  ai: 'ai-ml',
  async: 'backend',
  security: 'backend',
  realtime: 'backend',
  resilience: 'backend',
  tooling: 'tools',
};

const CATEGORY_PHASE: Record<string, string> = {
  architecture: 'design',
  data: 'development',
  frontend: 'development',
  quality: 'quality',
  ai: 'ai',
  async: 'development',
  security: 'development',
  realtime: 'development',
  resilience: 'infra',
  tooling: 'development',
};

function pickByFrequency<T extends string>(
  values: T[],
  orderMap: Map<string, number>,
): T | undefined {
  if (values.length === 0) return undefined;

  const counts = new Map<T, number>();
  for (const value of values) {
    counts.set(value, (counts.get(value) ?? 0) + 1);
  }

  const max = Math.max(...counts.values());
  const tied = [...counts.entries()]
    .filter(([, count]) => count === max)
    .map(([value]) => value);

  return tied.sort((a, b) => (orderMap.get(a) ?? 99) - (orderMap.get(b) ?? 99))[0];
}

function relatedSkills(concept: Concept, skillById: Map<string, Skill>): Skill[] {
  return concept.relatedSkillIds
    .map((id) => skillById.get(id))
    .filter((skill): skill is Skill => skill != null);
}

export function placeConcepts(data: LadderData): PlacedConcept[] {
  const skillById = new Map(data.skills.map((skill) => [skill.id, skill]));
  const phaseOrder = new Map(data.phases.map((phase) => [phase.id, phase.order]));
  const layerOrder = new Map(data.layers.map((layer) => [layer.id, layer.order]));

  return data.concepts.map((concept) => {
    const related = relatedSkills(concept, skillById);

    if (related.length > 0) {
      return {
        concept,
        phaseId: pickByFrequency(
          related.map((skill) => skill.phaseId),
          phaseOrder,
        )!,
        layerId: pickByFrequency(
          related.map((skill) => skill.layerId),
          layerOrder,
        )!,
      };
    }

    return {
      concept,
      phaseId: CATEGORY_PHASE[concept.category] ?? 'development',
      layerId: CATEGORY_LAYER[concept.category] ?? 'backend',
    };
  });
}

export function conceptsForPhaseLayer(
  placed: PlacedConcept[],
  phaseId: string,
  layerId: string,
): Concept[] {
  return placed
    .filter((entry) => entry.phaseId === phaseId && entry.layerId === layerId)
    .map((entry) => entry.concept)
    .sort((a, b) => a.order - b.order);
}

export function countConceptsForPhase(placed: PlacedConcept[], phaseId: string): number {
  return placed.filter((entry) => entry.phaseId === phaseId).length;
}
