import {
  readLadder,
  writeLadder,
  validateSkill,
  validateConcept,
} from '../ladderStore.js';
import {
  sendJson,
  sendError,
  parseBody,
  slugify,
} from '../config.js';
import {
  verifyPassword,
  setSessionCookie,
  clearSessionCookie,
  isAuthenticated,
  requireAuth,
} from '../auth.js';

function uniqueId(base, existing) {
  let id = slugify(base);
  if (!id) id = 'item';
  let candidate = id;
  let i = 2;
  while (existing.has(candidate)) {
    candidate = `${id}-${i}`;
    i++;
  }
  return candidate;
}

export async function handleAdmin(req, res, pathname) {
  const segments = pathname.split('/').filter(Boolean);
  const resource = segments[2];

  if (resource === 'login' && req.method === 'POST') {
    try {
      const body = await parseBody(req);
      if (!verifyPassword(body.password || '')) {
        sendError(res, 401, 'Invalid password');
        return;
      }
      sendJson(res, 200, { ok: true }, { 'Set-Cookie': setSessionCookie(res) });
    } catch {
      sendError(res, 400, 'Invalid request');
    }
    return;
  }

  if (resource === 'logout' && req.method === 'POST') {
    sendJson(res, 200, { ok: true }, { 'Set-Cookie': clearSessionCookie() });
    return;
  }

  if (resource === 'me' && req.method === 'GET') {
    sendJson(res, 200, { authenticated: isAuthenticated(req) });
    return;
  }

  if (!requireAuth(req, res)) {
    sendError(res, 401, 'Unauthorized');
    return;
  }

  try {
    if (resource === 'skills') {
      await handleSkills(req, res, segments);
      return;
    }
    if (resource === 'concepts') {
      await handleConcepts(req, res, segments);
      return;
    }
    sendError(res, 404, 'Not found');
  } catch (err) {
    sendError(res, 500, err.message);
  }
}

async function handleSkills(req, res, segments) {
  const data = await readLadder();
  const skillIds = new Set(data.skills.map((s) => s.id));

  if (segments.length === 3 && req.method === 'POST') {
    const body = await parseBody(req);
    const errors = validateSkill(body);
    if (errors.length) {
      sendError(res, 400, errors.join(', '));
      return;
    }
    const id = body.id?.trim() || uniqueId(body.title, skillIds);
    if (skillIds.has(id)) {
      sendError(res, 409, 'Skill id already exists');
      return;
    }
    if (!data.phases.some((p) => p.id === body.phaseId)) {
      sendError(res, 400, 'Invalid phaseId');
      return;
    }
    if (!data.layers.some((l) => l.id === body.layerId)) {
      sendError(res, 400, 'Invalid layerId');
      return;
    }
    const skill = {
      id,
      title: body.title.trim(),
      description: body.description.trim(),
      docUrl: body.docUrl?.trim() || '',
      phaseId: body.phaseId,
      layerId: body.layerId,
      relatedConceptIds: Array.isArray(body.relatedConceptIds) ? body.relatedConceptIds : [],
    };
    data.skills.push(skill);
    const saved = await writeLadder(data);
    sendJson(res, 201, saved.skills.find((s) => s.id === id));
    return;
  }

  const skillId = segments[3];
  if (!skillId) {
    sendError(res, 404, 'Not found');
    return;
  }

  const index = data.skills.findIndex((s) => s.id === skillId);
  if (index === -1) {
    sendError(res, 404, 'Skill not found');
    return;
  }

  if (req.method === 'PUT') {
    const body = await parseBody(req);
    const errors = validateSkill(body);
    if (errors.length) {
      sendError(res, 400, errors.join(', '));
      return;
    }
    if (!data.phases.some((p) => p.id === body.phaseId)) {
      sendError(res, 400, 'Invalid phaseId');
      return;
    }
    if (!data.layers.some((l) => l.id === body.layerId)) {
      sendError(res, 400, 'Invalid layerId');
      return;
    }
    data.skills[index] = {
      ...data.skills[index],
      title: body.title.trim(),
      description: body.description.trim(),
      docUrl: body.docUrl?.trim() || '',
      phaseId: body.phaseId,
      layerId: body.layerId,
      relatedConceptIds: Array.isArray(body.relatedConceptIds) ? body.relatedConceptIds : [],
    };
    for (const concept of data.concepts) {
      concept.relatedSkillIds = concept.relatedSkillIds.filter((id) => id !== skillId);
    }
    const saved = await writeLadder(data);
    sendJson(res, 200, saved.skills.find((s) => s.id === skillId));
    return;
  }

  if (req.method === 'DELETE') {
    data.skills.splice(index, 1);
    for (const concept of data.concepts) {
      concept.relatedSkillIds = concept.relatedSkillIds.filter((id) => id !== skillId);
    }
    await writeLadder(data);
    sendJson(res, 200, { ok: true });
    return;
  }

  sendError(res, 405, 'Method not allowed');
}

async function handleConcepts(req, res, segments) {
  const data = await readLadder();
  const conceptIds = new Set(data.concepts.map((c) => c.id));

  if (segments.length === 3 && req.method === 'POST') {
    const body = await parseBody(req);
    const errors = validateConcept(body);
    if (errors.length) {
      sendError(res, 400, errors.join(', '));
      return;
    }
    const id = body.id?.trim() || uniqueId(body.title, conceptIds);
    if (conceptIds.has(id)) {
      sendError(res, 409, 'Concept id already exists');
      return;
    }
    const maxOrder = data.concepts.reduce((m, c) => Math.max(m, c.order || 0), 0);
    const concept = {
      id,
      title: body.title.trim(),
      description: body.description.trim(),
      docUrl: body.docUrl?.trim() || '',
      order: body.order !== undefined ? Number(body.order) : maxOrder + 1,
      category: body.category?.trim() || 'general',
      relatedSkillIds: Array.isArray(body.relatedSkillIds) ? body.relatedSkillIds : [],
    };
    data.concepts.push(concept);
    const saved = await writeLadder(data);
    sendJson(res, 201, saved.concepts.find((c) => c.id === id));
    return;
  }

  const conceptId = segments[3];
  if (!conceptId) {
    sendError(res, 404, 'Not found');
    return;
  }

  const index = data.concepts.findIndex((c) => c.id === conceptId);
  if (index === -1) {
    sendError(res, 404, 'Concept not found');
    return;
  }

  if (req.method === 'PUT') {
    const body = await parseBody(req);
    const errors = validateConcept(body);
    if (errors.length) {
      sendError(res, 400, errors.join(', '));
      return;
    }
    data.concepts[index] = {
      ...data.concepts[index],
      title: body.title.trim(),
      description: body.description.trim(),
      docUrl: body.docUrl?.trim() || '',
      order: body.order !== undefined ? Number(body.order) : data.concepts[index].order,
      category: body.category?.trim() || 'general',
      relatedSkillIds: Array.isArray(body.relatedSkillIds) ? body.relatedSkillIds : [],
    };
    for (const skill of data.skills) {
      skill.relatedConceptIds = skill.relatedConceptIds.filter((id) => id !== conceptId);
    }
    const saved = await writeLadder(data);
    sendJson(res, 200, saved.concepts.find((c) => c.id === conceptId));
    return;
  }

  if (req.method === 'DELETE') {
    data.concepts.splice(index, 1);
    for (const skill of data.skills) {
      skill.relatedConceptIds = skill.relatedConceptIds.filter((id) => id !== conceptId);
    }
    await writeLadder(data);
    sendJson(res, 200, { ok: true });
    return;
  }

  sendError(res, 405, 'Method not allowed');
}
