import type { Concept, LadderData, Skill } from './types';

async function request<T>(url: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(url, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error((data as { error?: string }).error || `HTTP ${res.status}`);
  }
  return data as T;
}

export function fetchLadder(): Promise<LadderData> {
  return request<LadderData>('/api/ladder');
}

export function checkAuth(): Promise<{ authenticated: boolean }> {
  return request('/api/admin/me');
}

export function login(password: string): Promise<{ ok: boolean }> {
  return request('/api/admin/login', {
    method: 'POST',
    body: JSON.stringify({ password }),
  });
}

export function logout(): Promise<{ ok: boolean }> {
  return request('/api/admin/logout', { method: 'POST' });
}

export function createSkill(skill: Omit<Skill, 'id'> & { id?: string }): Promise<Skill> {
  return request('/api/admin/skills', { method: 'POST', body: JSON.stringify(skill) });
}

export function updateSkill(id: string, skill: Partial<Skill>): Promise<Skill> {
  return request(`/api/admin/skills/${id}`, { method: 'PUT', body: JSON.stringify(skill) });
}

export function deleteSkill(id: string): Promise<{ ok: boolean }> {
  return request(`/api/admin/skills/${id}`, { method: 'DELETE' });
}

export function createConcept(concept: Omit<Concept, 'id'> & { id?: string }): Promise<Concept> {
  return request('/api/admin/concepts', { method: 'POST', body: JSON.stringify(concept) });
}

export function updateConcept(id: string, concept: Partial<Concept>): Promise<Concept> {
  return request(`/api/admin/concepts/${id}`, { method: 'PUT', body: JSON.stringify(concept) });
}

export function deleteConcept(id: string): Promise<{ ok: boolean }> {
  return request(`/api/admin/concepts/${id}`, { method: 'DELETE' });
}
