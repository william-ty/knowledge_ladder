import { readFileSync, writeFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const path = join(dirname(fileURLToPath(import.meta.url)), '..', 'data', 'ladder.json');
const data = JSON.parse(readFileSync(path, 'utf8'));

const REMOVE_IDS = new Set([
  'threat-modeling',
  'react-hooks-state',
  'unit-tests-dotnet',
  'figma-maquettes',
  'openapi-swagger',
  'monorepo-architecture',
  'design-system-tamagui',
  'newman-api-tests',
  'dotnet',
]);

const NEW_SKILLS = [
  {
    id: 'figma',
    title: 'Figma',
    description: 'UI design collaboratif — maquettes haute fidélité, composants, handoff dev (Interax, Kosmolab).',
    docUrl: 'https://www.figma.com/',
    phaseId: 'design',
    layerId: 'frontend',
    relatedConceptIds: ['design-system'],
  },
  {
    id: 'maquettage-ux',
    title: 'Maquettage UX',
    description: 'Wireframes, parcours utilisateur et itérations basse fidélité avant intégration.',
    docUrl: 'https://www.nngroup.com/articles/wireframes/',
    phaseId: 'design',
    layerId: 'frontend',
    relatedConceptIds: ['design-system'],
  },
  {
    id: 'illustrator',
    title: 'Adobe Illustrator',
    description: 'Assets vectoriels, iconographie et visuels exportables pour le web.',
    docUrl: 'https://helpx.adobe.com/illustrator/user-guide.html',
    phaseId: 'design',
    layerId: 'frontend',
    relatedConceptIds: [],
  },
  {
    id: 'openapi',
    title: 'OpenAPI',
    description: 'Spécification de contrat API — schéma, endpoints, types partagés front/back.',
    docUrl: 'https://spec.openapis.org/oas/latest.html',
    phaseId: 'design',
    layerId: 'backend',
    relatedConceptIds: ['validation-schema', 'api-testing'],
  },
  {
    id: 'swagger',
    title: 'Swagger',
    description: 'Outils autour d\'OpenAPI — Swagger UI, codegen, documentation interactive (NestJS, Mapadora).',
    docUrl: 'https://swagger.io/tools/swagger-ui/',
    phaseId: 'development',
    layerId: 'backend',
    relatedConceptIds: ['api-testing'],
  },
  {
    id: 'turborepo',
    title: 'Turborepo',
    description: 'Build orchestrator monorepo — cache distant, pipelines par package (Kosmolab).',
    docUrl: 'https://turbo.build/repo/docs',
    phaseId: 'development',
    layerId: 'tools',
    relatedConceptIds: ['monorepo'],
  },
  {
    id: 'nx',
    title: 'Nx',
    description: 'Monorepo toolkit — graph de dépendances, générateurs, cache intelligent.',
    docUrl: 'https://nx.dev/getting-started/intro',
    phaseId: 'development',
    layerId: 'tools',
    relatedConceptIds: ['monorepo'],
  },
  {
    id: 'npm',
    title: 'npm',
    description: 'Registry et CLI Node — scripts, semver, publication de packages.',
    docUrl: 'https://docs.npmjs.com/',
    phaseId: 'development',
    layerId: 'tools',
    relatedConceptIds: ['monorepo'],
  },
  {
    id: 'yarn',
    title: 'Yarn',
    description: 'Gestionnaire de paquets — workspaces monorepo, résolution déterministe.',
    docUrl: 'https://yarnpkg.com/getting-started',
    phaseId: 'development',
    layerId: 'tools',
    relatedConceptIds: ['monorepo'],
  },
  {
    id: 'pnpm',
    title: 'pnpm',
    description: 'Gestionnaire de paquets — store content-addressable, workspaces, perf disque.',
    docUrl: 'https://pnpm.io/',
    phaseId: 'development',
    layerId: 'tools',
    relatedConceptIds: ['monorepo'],
  },
  {
    id: 'tamagui',
    title: 'Tamagui',
    description: 'UI cross-platform React Native + web — composants optimisés, tokens partagés.',
    docUrl: 'https://tamagui.dev/',
    phaseId: 'development',
    layerId: 'mobile',
    relatedConceptIds: ['design-system'],
  },
  {
    id: 'emotion',
    title: 'Emotion',
    description: 'CSS-in-JS — styled, css prop, theming dynamique React.',
    docUrl: 'https://emotion.sh/docs/introduction',
    phaseId: 'development',
    layerId: 'frontend',
    relatedConceptIds: ['design-system'],
  },
  {
    id: 'styled-components',
    title: 'Styled Components',
    description: 'CSS-in-JS par composants — props dynamiques, theming, scoped styles.',
    docUrl: 'https://styled-components.com/docs',
    phaseId: 'development',
    layerId: 'frontend',
    relatedConceptIds: ['design-system'],
  },
  {
    id: 'dotnet-core',
    title: '.NET Core',
    description: 'Stack moderne cross-platform — ASP.NET Core, async/await, DI, APIs REST.',
    docUrl: 'https://learn.microsoft.com/en-us/dotnet/core/introduction',
    phaseId: 'development',
    layerId: 'backend',
    relatedConceptIds: [
      'ioc-di',
      'repository-pattern',
      'unit-of-work',
      'configure-await',
      'cancellation-token',
      'cross-cutting-concerns',
      'separation-of-concerns',
    ],
  },
  {
    id: 'dotnet-framework',
    title: '.NET Framework',
    description: 'Stack legacy Windows — ASP.NET MVC, Razor, jQuery, CEGI Santé.',
    docUrl: 'https://learn.microsoft.com/en-us/dotnet/framework/',
    phaseId: 'development',
    layerId: 'backend',
    relatedConceptIds: [
      'schema-chemin-donnees',
      'action-filters',
      'ioc-di',
      'separation-of-concerns',
    ],
  },
  {
    id: 'entity-framework',
    title: 'Entity Framework',
    description: 'ORM .NET — DbContext, migrations, Fluent API, LINQ, code-first.',
    docUrl: 'https://learn.microsoft.com/en-us/ef/core/',
    phaseId: 'development',
    layerId: 'data',
    relatedConceptIds: [
      'dbcontext',
      'ef-mapping',
      'ef-include',
      'concurrency-column',
      'unit-of-work',
      'repository-pattern',
    ],
  },
  {
    id: 'newman',
    title: 'Newman',
    description: 'Runner CLI Postman — exécuter collections en CI, rapports automatisés.',
    docUrl: 'https://learning.postman.com/docs/collections/using-newman-cli/command-line-integration-with-newman/',
    phaseId: 'quality',
    layerId: 'tools',
    relatedConceptIds: ['api-testing'],
  },
];

const NEW_CONCEPTS = [
  {
    id: 'react-hooks',
    title: 'React Hooks',
    description: 'useState, useEffect, useMemo, useCallback — état et effets dans les composants fonctionnels.',
    docUrl: 'https://react.dev/reference/react/hooks',
    order: 36,
    category: 'frontend',
    relatedSkillIds: ['react', 'nextjs', 'react-native'],
  },
  {
    id: 'react-context',
    title: 'React Context',
    description: 'Partager état sans prop drilling — createContext, useContext, composition.',
    docUrl: 'https://react.dev/learn/passing-data-deeply-with-context',
    order: 37,
    category: 'frontend',
    relatedSkillIds: ['react', 'nextjs'],
  },
  {
    id: 'unit-testing',
    title: 'Tests unitaires',
    description: 'Isoler une unité de code, mocks, pattern AAA — Vitest, xUnit, Jest.',
    docUrl: 'https://martinfowler.com/bliki/UnitTest.html',
    order: 38,
    category: 'quality',
    relatedSkillIds: ['vitest', 'dotnet-core', 'dotnet-framework'],
  },
  {
    id: 'api-testing',
    title: 'Tests API',
    description: 'Contract testing, assertions HTTP, scénarios d\'intégration — manuel et CI.',
    docUrl: 'https://martinfowler.com/articles/practical-test-pyramid.html',
    order: 39,
    category: 'quality',
    relatedSkillIds: ['postman', 'newman', 'openapi'],
  },
  {
    id: 'design-system',
    title: 'Design system',
    description: 'Tokens, composants réutilisables, documentation — cohérence web/mobile.',
    docUrl: 'https://www.designsystems.com/',
    order: 40,
    category: 'frontend',
    relatedSkillIds: ['figma', 'tailwind', 'tamagui', 'emotion', 'styled-components', 'material-ui'],
  },
  {
    id: 'monorepo',
    title: 'Monorepo',
    description: 'Plusieurs packages/apps dans un même dépôt — workspaces, dépendances internes.',
    docUrl: 'https://monorepo.tools/',
    order: 41,
    category: 'architecture',
    relatedSkillIds: ['turborepo', 'nx', 'yarn', 'pnpm', 'npm'],
  },
];

const idMap = {
  'figma-maquettes': 'figma',
  'openapi-swagger': 'openapi',
  'monorepo-architecture': 'turborepo',
  'design-system-tamagui': 'tamagui',
  'newman-api-tests': 'newman',
  'react-hooks-state': 'react-hooks',
  'unit-tests-dotnet': 'unit-testing',
  dotnet: 'dotnet-core',
};

function remapId(id) {
  return idMap[id] || id;
}

// Remove old skills
data.skills = data.skills.filter((s) => !REMOVE_IDS.has(s.id));

const byId = new Map(data.skills.map((s) => [s.id, s]));

// Add / update skills
for (const skill of NEW_SKILLS) {
  if (byId.has(skill.id)) {
    Object.assign(byId.get(skill.id), skill);
  } else {
    data.skills.push(skill);
    byId.set(skill.id, skill);
  }
}

// Move specs-techniques to design phase
const specs = byId.get('specs-techniques');
if (specs) {
  specs.phaseId = 'design';
  specs.title = 'Spécifications techniques backend';
  specs.description =
    'Rédiger specs API, contraintes techniques et décisions d\'architecture avant développement.';
}

// Tailwind: clarify as CSS framework in dev
const tailwind = byId.get('tailwind');
if (tailwind) {
  tailwind.description =
    'Framework CSS utility-first — tokens, responsive, intégration Vite/React (Qwote, Kosmolab).';
}

// Postman: manual exploration tool
const postman = byId.get('postman');
if (postman) {
  postman.description =
    'Client GUI — explorer, debugger et composer des requêtes API manuellement.';
  postman.relatedConceptIds = ['api-testing'];
}

// Vitest: tool for unit tests, not the concept itself
const vitest = byId.get('vitest');
if (vitest) {
  vitest.relatedConceptIds = ['unit-testing'];
}

// React: link to hook/context concepts, not as stack lump
const react = byId.get('react');
if (react) {
  react.relatedConceptIds = ['react-hooks', 'react-context', 'react-provider', 'event-bus'];
}

// NestJS: reference swagger not openapi-swagger
const nestjs = byId.get('nestjs');
if (nestjs) {
  nestjs.description =
    'API modulaire en production — Kosmolab (13 modules métier, REST + OpenAPI/Swagger).';
}

// Merge new concepts
const conceptById = new Map(data.concepts.map((c) => [c.id, c]));
for (const concept of NEW_CONCEPTS) {
  if (conceptById.has(concept.id)) {
    Object.assign(conceptById.get(concept.id), concept);
  } else {
    data.concepts.push(concept);
    conceptById.set(concept.id, concept);
  }
}

// Update react-provider concept
const reactProvider = conceptById.get('react-provider');
if (reactProvider) {
  reactProvider.relatedSkillIds = ['react', 'nextjs'];
}

// Update monolithe-modulaire — monorepo is now a concept
const monolithe = conceptById.get('monolithe-modulaire');
if (monolithe) {
  monolithe.relatedSkillIds = ['nestjs', 'turborepo', 'nx', 'architecture-metier', 'lead-technique'];
}

// Update validation-schema
const validationSchema = conceptById.get('validation-schema');
if (validationSchema) {
  validationSchema.relatedSkillIds = ['openapi', 'prisma', 'zod', 'typescript'];
}

// Remap EF-related concepts to entity-framework skill
const efConcepts = ['dbcontext', 'ef-mapping', 'ef-include', 'concurrency-column'];
for (const cid of efConcepts) {
  const c = conceptById.get(cid);
  if (c) {
    c.relatedSkillIds = c.relatedSkillIds.map(remapId).filter((id) => id !== 'dotnet-core');
    if (!c.relatedSkillIds.includes('entity-framework')) c.relatedSkillIds.push('entity-framework');
  }
}

// Remap remaining dotnet → dotnet-core / dotnet-framework
const frameworkConcepts = ['schema-chemin-donnees', 'action-filters'];
for (const concept of data.concepts) {
  concept.relatedSkillIds = (concept.relatedSkillIds || [])
    .map(remapId)
    .map((id) => {
      if (id === 'dotnet-core' && frameworkConcepts.includes(concept.id)) return 'dotnet-framework';
      return id;
    })
    .filter((id) => byId.has(id))
    .filter((id, i, arr) => arr.indexOf(id) === i);
}

// Remap skill concept refs
for (const skill of data.skills) {
  skill.relatedConceptIds = (skill.relatedConceptIds || [])
    .map(remapId)
    .filter((id) => conceptById.has(id))
    .filter((id, i, arr) => arr.indexOf(id) === i);
}

writeFileSync(path, JSON.stringify(data, null, 2));
console.log('Refine done:', data.skills.length, 'skills,', data.concepts.length, 'concepts');
