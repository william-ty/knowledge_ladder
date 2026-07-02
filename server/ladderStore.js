import { readFile, writeFile, mkdir, copyFile } from 'fs/promises';
import { existsSync } from 'fs';
import { LADDER_PATH, BACKUPS_DIR } from './config.js';

function syncRelations(data) {
  const skillMap = new Map(data.skills.map((s) => [s.id, s]));
  const conceptMap = new Map(data.concepts.map((c) => [c.id, c]));

  for (const skill of data.skills) {
    if (!Array.isArray(skill.relatedConceptIds)) skill.relatedConceptIds = [];
  }
  for (const concept of data.concepts) {
    if (!Array.isArray(concept.relatedSkillIds)) concept.relatedSkillIds = [];
  }

  for (const concept of data.concepts) {
    concept.relatedSkillIds = concept.relatedSkillIds.filter((id) => skillMap.has(id));
  }

  for (const skill of data.skills) {
    skill.relatedConceptIds = skill.relatedConceptIds.filter((id) => conceptMap.has(id));
    for (const conceptId of skill.relatedConceptIds) {
      const concept = conceptMap.get(conceptId);
      if (concept && !concept.relatedSkillIds.includes(skill.id)) {
        concept.relatedSkillIds.push(skill.id);
      }
    }
  }

  for (const concept of data.concepts) {
    for (const skillId of concept.relatedSkillIds) {
      const skill = skillMap.get(skillId);
      if (skill && !skill.relatedConceptIds.includes(concept.id)) {
        skill.relatedConceptIds.push(concept.id);
      }
    }
  }

  return data;
}

export async function readLadder() {
  const raw = await readFile(LADDER_PATH, 'utf-8');
  return syncRelations(JSON.parse(raw));
}

export async function writeLadder(data) {
  const synced = syncRelations(structuredClone(data));

  if (!existsSync(BACKUPS_DIR)) {
    await mkdir(BACKUPS_DIR, { recursive: true });
  }

  if (existsSync(LADDER_PATH)) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    await copyFile(LADDER_PATH, `${BACKUPS_DIR}/ladder-${timestamp}.json`);
  }

  const tmpPath = `${LADDER_PATH}.tmp`;
  await writeFile(tmpPath, JSON.stringify(synced, null, 2), 'utf-8');
  await writeFile(LADDER_PATH, JSON.stringify(synced, null, 2), 'utf-8');
  const { unlink } = await import('fs/promises');
  try {
    await unlink(tmpPath);
  } catch {
    // ignore
  }

  return synced;
}

export function validateSkill(body, existingIds = new Set()) {
  const errors = [];
  if (!body.title?.trim()) errors.push('title is required');
  if (!body.description?.trim()) errors.push('description is required');
  if (!body.phaseId?.trim()) errors.push('phaseId is required');
  if (!body.layerId?.trim()) errors.push('layerId is required');
  if (body.docUrl && !/^https?:\/\/.+/.test(body.docUrl)) {
    errors.push('docUrl must be a valid http(s) URL');
  }
  return errors;
}

export function validateConcept(body) {
  const errors = [];
  if (!body.title?.trim()) errors.push('title is required');
  if (!body.description?.trim()) errors.push('description is required');
  if (body.order !== undefined && Number.isNaN(Number(body.order))) {
    errors.push('order must be a number');
  }
  if (body.docUrl && !/^https?:\/\/.+/.test(body.docUrl)) {
    errors.push('docUrl must be a valid http(s) URL');
  }
  return errors;
}
