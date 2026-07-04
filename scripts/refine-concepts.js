import { readFileSync, writeFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const path = join(dirname(fileURLToPath(import.meta.url)), '..', 'data', 'ladder.json');
const data = JSON.parse(readFileSync(path, 'utf8'));

const REMOVE_CONCEPT_IDS = new Set([
  'zod-concept',
  'redux-concept',
  'zustand-concept',
  'tanstack-query-concept',
  'ajax-concept',
  'webrtc',
  'jwt-auth',
  'ef-mapping',
  'ef-include',
  'dbcontext',
  'event-emitter',
  'lazy-dependency',
  'patch-package',
]);

function remapConceptId(id) {
  const map = {
    'zod-concept': 'validation-schema',
    'jwt-auth': 'auth',
    'event-emitter': 'pub-sub',
    'lazy-dependency': 'lazy-loading',
  };
  if (map[id]) return map[id];
  if (REMOVE_CONCEPT_IDS.has(id)) return null;
  return id;
}

const NEW_SKILLS = [
  {
    id: 'jwt',
    title: 'JWT',
    description: 'Tokens signés stateless — claims, expiration, intégration API REST (Kosmolab, NestJS).',
    docUrl: 'https://jwt.io/introduction',
    phaseId: 'development',
    layerId: 'backend',
    relatedConceptIds: ['auth'],
  },
  {
    id: 'webrtc',
    title: 'WebRTC',
    description: 'Communication temps réel P2P — audio, vidéo, data channels (apps mobiles).',
    docUrl: 'https://webrtc.org/getting-started/overview',
    phaseId: 'development',
    layerId: 'mobile',
    relatedConceptIds: [],
  },
];

data.concepts = data.concepts.filter((c) => !REMOVE_CONCEPT_IDS.has(c.id));

const conceptById = new Map(data.concepts.map((c) => [c.id, c]));

const validation = conceptById.get('validation-schema');
if (validation) {
  validation.title = 'Validation';
  validation.description =
    'Contrôler les données à la frontière — schémas, parse, contrats API, typage runtime (Zod, OpenAPI, Prisma).';
}

if (!conceptById.has('pub-sub')) {
  data.concepts.push({
    id: 'pub-sub',
    title: 'Pub / Sub',
    description:
      'Publier et s\'abonner à des événements — EventEmitter, observables, bus applicatif, découplage inter-modules.',
    docUrl: 'https://en.wikipedia.org/wiki/Publish%E2%80%93subscribe_pattern',
    order: 29,
    category: 'architecture',
    relatedSkillIds: ['nodejs', 'nestjs', 'socketio-realtime'],
  });
  conceptById.set('pub-sub', data.concepts.at(-1));
}

if (!conceptById.has('lazy-loading')) {
  data.concepts.push({
    id: 'lazy-loading',
    title: 'Lazy loading',
    description:
      'Charger une ressource ou dépendance à la demande — perf démarrage, services lazy, eager vs lazy fetch.',
    docUrl: 'https://en.wikipedia.org/wiki/Lazy_loading',
    order: 19,
    category: 'architecture',
    relatedSkillIds: ['symfony', 'dotnet-core', 'entity-framework'],
  });
  conceptById.set('lazy-loading', data.concepts.at(-1));
}

if (!conceptById.has('auth')) {
  data.concepts.push({
    id: 'auth',
    title: 'Authentification',
    description:
      'Identifier et autoriser les utilisateurs — sessions, tokens, guards, RBAC, sécurisation des APIs.',
    docUrl: 'https://owasp.org/www-project-web-security-testing-guide/latest/4-Web_Application_Security_Testing/04-Authentication_Testing/README',
    order: 9,
    category: 'security',
    relatedSkillIds: ['jwt', 'nestjs', 'supabase'],
  });
  conceptById.set('auth', data.concepts.at(-1));
}

const skillById = new Map(data.skills.map((s) => [s.id, s]));
for (const skill of NEW_SKILLS) {
  if (skillById.has(skill.id)) {
    Object.assign(skillById.get(skill.id), skill);
  } else {
    data.skills.push(skill);
    skillById.set(skill.id, skill);
  }
}

for (const skill of data.skills) {
  skill.relatedConceptIds = (skill.relatedConceptIds || [])
    .map(remapConceptId)
    .filter((id) => id && conceptById.has(id))
    .filter((id, i, arr) => arr.indexOf(id) === i);
}

for (const concept of data.concepts) {
  concept.relatedSkillIds = (concept.relatedSkillIds || [])
    .filter((id) => skillById.has(id))
    .filter((id, i, arr) => arr.indexOf(id) === i);
}

const overrides = {
  'entity-framework': ['concurrency-column', 'unit-of-work', 'repository-pattern', 'lazy-loading'],
  zod: ['validation-schema'],
  'tanstack-query': [],
  redux: [],
  zustand: [],
  ajax: [],
  jquery: [],
  nestjs: ['monolithe-modulaire', 'event-bus', 'ioc-di', 'cross-cutting-concerns', 'pub-sub', 'auth'],
  nodejs: ['backpressure', 'pub-sub'],
  express: ['backpressure', 'pub-sub'],
  symfony: ['lazy-loading'],
  'react-native': [],
};

for (const [skillId, conceptIds] of Object.entries(overrides)) {
  const skill = skillById.get(skillId);
  if (skill) skill.relatedConceptIds = conceptIds.filter((id) => conceptById.has(id));
}

const authConcept = conceptById.get('auth');
if (authConcept) {
  authConcept.relatedSkillIds = ['jwt', 'nestjs', 'supabase'].filter((id) => skillById.has(id));
}

data.concepts.sort((a, b) => a.order - b.order);

writeFileSync(path, JSON.stringify(data, null, 2));
console.log('Concepts refined:', data.concepts.length, 'concepts,', data.skills.length, 'skills');
