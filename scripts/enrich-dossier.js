import { readFileSync, writeFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const path = join(dirname(fileURLToPath(import.meta.url)), '..', 'data', 'ladder.json');
const data = JSON.parse(readFileSync(path, 'utf8'));

const NEW_SKILLS = [
  {
    id: 'architecture-applicative',
    title: 'Architecture applicative',
    description:
      'Découper en applications, frontends, backends, APIs et intégrations — flux inter-services (Kosmolab web/mobile/API).',
    docUrl: 'https://c4model.com/',
    phaseId: 'design',
    layerId: 'product',
    relatedConceptIds: ['monolithe-modulaire'],
  },
  {
    id: 'architecture-logicielle',
    title: 'Architecture logicielle',
    description:
      'Organisation interne du code — modules, patterns, dépendances, monolithe modulaire NestJS.',
    docUrl: 'https://martinfowler.com/architecture/',
    phaseId: 'design',
    layerId: 'backend',
    relatedConceptIds: ['monolithe-modulaire', 'separation-of-concerns', 'ioc-di'],
  },
  {
    id: 'architecture-technique',
    title: 'Architecture technique',
    description:
      'Infra, cloud, CI/CD, observabilité, scalabilité — AWS, Docker, monorepo, déploiement prod.',
    docUrl: 'https://12factor.net/',
    phaseId: 'design',
    layerId: 'infra',
    relatedConceptIds: ['monorepo'],
  },
  {
    id: 'html',
    title: 'HTML',
    description: 'Sémantique, accessibilité, structure — base de toutes les interfaces web.',
    docUrl: 'https://developer.mozilla.org/fr/docs/Web/HTML',
    phaseId: 'development',
    layerId: 'frontend',
    relatedConceptIds: [],
  },
  {
    id: 'css',
    title: 'CSS',
    description: 'Layout, responsive, animations natives — fondation avant Tailwind/SASS.',
    docUrl: 'https://developer.mozilla.org/fr/docs/Web/CSS',
    phaseId: 'development',
    layerId: 'frontend',
    relatedConceptIds: ['design-system'],
  },
  {
    id: 'python',
    title: 'Python',
    description: 'Scripts, APIs desktop Interax — terminaux RFID, interfaçage Symfony ↔ Python.',
    docUrl: 'https://docs.python.org/3/',
    phaseId: 'development',
    layerId: 'backend',
    relatedConceptIds: [],
  },
  {
    id: 'deno',
    title: 'Deno',
    description: 'Runtime TypeScript — Supabase Edge Functions Qwote, serverless Deno deploy.',
    docUrl: 'https://docs.deno.com/',
    phaseId: 'development',
    layerId: 'backend',
    relatedConceptIds: [],
  },
  {
    id: 'doctrine',
    title: 'Doctrine ORM',
    description: 'ORM Symfony — entités, migrations, DQL, API Interax PostgreSQL.',
    docUrl: 'https://www.doctrine-project.org/projects/doctrine-orm/en/latest/',
    phaseId: 'development',
    layerId: 'data',
    relatedConceptIds: ['repository-pattern'],
  },
  {
    id: 'aspnet',
    title: 'ASP.NET',
    description: 'Web MVC et Core — controllers, Razor, ViewModels, pipeline CEGI Santé.',
    docUrl: 'https://learn.microsoft.com/en-us/aspnet/core/',
    phaseId: 'development',
    layerId: 'backend',
    relatedConceptIds: ['ioc-di', 'schema-chemin-donnees', 'action-filters'],
  },
  {
    id: 'winforms',
    title: 'WinForms',
    description: 'Desktop C# — gestion stock Diatem, logiciel métier WinForms .NET.',
    docUrl: 'https://learn.microsoft.com/en-us/dotnet/desktop/winforms/',
    phaseId: 'development',
    layerId: 'backend',
    relatedConceptIds: ['desktop-development'],
  },
  {
    id: 'qt-designer',
    title: 'Qt Designer',
    description: 'UI desktop Python — terminaux RFID Interax, interfaces locales club sport.',
    docUrl: 'https://doc.qt.io/qtforpython-6/',
    phaseId: 'development',
    layerId: 'tools',
    relatedConceptIds: ['desktop-development'],
  },
  {
    id: 'react-email',
    title: 'React Email',
    description: 'Templates email React — digest Kosmolab, notifications, composants réutilisables.',
    docUrl: 'https://react.email/docs/introduction',
    phaseId: 'development',
    layerId: 'frontend',
    relatedConceptIds: ['email-transactionnel'],
  },
  {
    id: 'brevo',
    title: 'Brevo',
    description: 'Envoi transactionnel SMTP/API — emails Kosmolab, campagnes, délivrabilité.',
    docUrl: 'https://developers.brevo.com/',
    phaseId: 'development',
    layerId: 'infra',
    relatedConceptIds: ['email-transactionnel'],
  },
  {
    id: 'chrome-extension',
    title: 'Extensions Chrome (MV3)',
    description: 'Manifest V3 — injection shortcodes, content scripts, popup config (projet 2023).',
    docUrl: 'https://developer.chrome.com/docs/extensions/mv3/',
    phaseId: 'development',
    layerId: 'frontend',
    relatedConceptIds: [],
  },
  {
    id: 'pdf-export',
    title: 'Export PDF',
    description: 'Génération devis PDF Qwote — mise en page, partage client, versioning.',
    docUrl: 'https://developer.mozilla.org/en-US/docs/Web/API/Window/print',
    phaseId: 'development',
    layerId: 'backend',
    relatedConceptIds: [],
  },
  {
    id: 'slack',
    title: 'Slack',
    description: 'Communication équipe — coordination client/agence, notifications projet.',
    docUrl: 'https://api.slack.com/',
    phaseId: 'need',
    layerId: 'tools',
    relatedConceptIds: [],
  },
  {
    id: 'zsh',
    title: 'ZSH',
    description: 'Shell et productivité terminal — scripts, aliases, workflow DevOps local.',
    docUrl: 'https://zsh.sourceforge.io/Doc/',
    phaseId: 'infra',
    layerId: 'tools',
    relatedConceptIds: [],
  },
  {
    id: 'rfid-integration',
    title: 'Intégration RFID',
    description: 'Contrôle d\'accès club sport Interax — cartes RFID, terminaux, API Python ↔ Symfony.',
    docUrl: 'https://en.wikipedia.org/wiki/Radio-frequency_identification',
    phaseId: 'development',
    layerId: 'mobile',
    relatedConceptIds: [],
  },
  {
    id: 'geo-search',
    title: 'Recherche géolocalisée',
    description: 'Filtres géo, cartes, recherche proximité — PostGIS Kosmolab, Mapbox.',
    docUrl: 'https://postgis.net/documentation/',
    phaseId: 'development',
    layerId: 'data',
    relatedConceptIds: ['geolocalisation'],
  },
  {
    id: 'saas-produit',
    title: 'Produit SaaS',
    description: 'Abonnements, crédits, freemium — modèle économique Qwote & Kosmolab Premium.',
    docUrl: 'https://www.saastr.com/',
    phaseId: 'design',
    layerId: 'product',
    relatedConceptIds: ['paiements-en-ligne'],
  },
  {
    id: 'documentation-fonctionnelle',
    title: 'Documentation fonctionnelle',
    description: 'Specs, user stories, critères d\'acceptation — livrables Agile Arpejio.',
    docUrl: 'https://www.mountaingoatsoftware.com/agile/user-stories',
    phaseId: 'need',
    layerId: 'product',
    relatedConceptIds: [],
  },
  {
    id: 'relation-client',
    title: 'Relation client',
    description: 'Prototypage, itérations, maintenance évolutive — freelance Arpejio direct client.',
    docUrl: 'https://www.arpejio.com/',
    phaseId: 'need',
    layerId: 'product',
    relatedConceptIds: [],
  },
  {
    id: 'audit-refactoring',
    title: 'Audit & refactoring',
    description: 'Stabilisation codebase legacy — Ureko React Native, dette technique, plan de reprise.',
    docUrl: 'https://martinfowler.com/articles/technicalDebt.html',
    phaseId: 'quality',
    layerId: 'backend',
    relatedConceptIds: [],
  },
  {
    id: 'cms-headless',
    title: 'Headless CMS',
    description: 'Contenu découplé du front — API Strapi/Payload, consommation Next.js.',
    docUrl: 'https://strapi.io/headless-cms',
    phaseId: 'development',
    layerId: 'backend',
    relatedConceptIds: ['headless-cms', 'cms'],
  },
];

const NEW_CONCEPTS = [
  {
    id: 'headless-cms',
    title: 'Headless CMS',
    description: 'Séparer contenu et présentation — API REST/GraphQL, front Next.js consommateur.',
    docUrl: 'https://strapi.io/headless-cms',
    order: 44,
    category: 'architecture',
    relatedSkillIds: ['strapi', 'payload', 'cms-headless', 'nextjs'],
  },
  {
    id: 'cms',
    title: 'CMS',
    description: 'Gestion de contenu éditorial — WordPress, Drupal, headless ou monolithique.',
    docUrl: 'https://developer.wordpress.org/',
    order: 45,
    category: 'architecture',
    relatedSkillIds: ['wordpress', 'drupal', 'strapi', 'payload'],
  },
  {
    id: 'email-transactionnel',
    title: 'Email transactionnel',
    description: 'Notifications, digest, conformité — templates, délivrabilité, RGPD.',
    docUrl: 'https://www.brevo.com/blog/transactional-email/',
    order: 46,
    category: 'general',
    relatedSkillIds: ['react-email', 'brevo', 'rgpd-conformite'],
  },
  {
    id: 'desktop-development',
    title: 'Développement desktop',
    description: 'Applications natives bureau — WinForms C#, interfaces Python Qt.',
    docUrl: 'https://learn.microsoft.com/en-us/dotnet/desktop/',
    order: 47,
    category: 'general',
    relatedSkillIds: ['winforms', 'qt-designer', 'python', 'csharp-lang'],
  },
  {
    id: 'temps-reel',
    title: 'Temps réel',
    description: 'Messagerie, notifications, sync — WebSocket, WebRTC, cache Redis.',
    docUrl: 'https://socket.io/docs/v4/',
    order: 48,
    category: 'realtime',
    relatedSkillIds: ['socketio-realtime', 'webrtc', 'redis-cache'],
  },
  {
    id: 'geolocalisation',
    title: 'Géolocalisation',
    description: 'Recherche par proximité, filtres géo, cartographie — PostGIS, Mapbox.',
    docUrl: 'https://postgis.net/',
    order: 49,
    category: 'data',
    relatedSkillIds: ['postgis-geospatial', 'mapbox', 'geo-search'],
  },
  {
    id: 'paiements-en-ligne',
    title: 'Paiements en ligne',
    description: 'Abonnements, webhooks, idempotence — Stripe, Premium SaaS.',
    docUrl: 'https://stripe.com/docs/payments',
    order: 50,
    category: 'general',
    relatedSkillIds: ['stripe-payments', 'webhooks', 'saas-produit'],
  },
  {
    id: 'api-rest',
    title: 'API REST',
    description: 'Ressources HTTP, contrats, documentation — NestJS, Express, Symfony, OpenAPI.',
    docUrl: 'https://restfulapi.net/',
    order: 51,
    category: 'architecture',
    relatedSkillIds: ['nestjs', 'express', 'symfony', 'openapi', 'swagger'],
  },
];

const skillById = new Map(data.skills.map((s) => [s.id, s]));
for (const skill of NEW_SKILLS) {
  if (skillById.has(skill.id)) {
    Object.assign(skillById.get(skill.id), skill);
  } else {
    data.skills.push(skill);
    skillById.set(skill.id, skill);
  }
}

const conceptById = new Map(data.concepts.map((c) => [c.id, c]));
for (const concept of NEW_CONCEPTS) {
  if (conceptById.has(concept.id)) {
    Object.assign(conceptById.get(concept.id), concept);
  } else {
    data.concepts.push(concept);
    conceptById.set(concept.id, concept);
  }
}

// Renommer Vanilla JS & CSS → focus JS
const vanilla = skillById.get('vanilla-js-css');
if (vanilla) {
  vanilla.title = 'Vanilla JavaScript';
  vanilla.description = 'JavaScript natif — DOM, events, modules ES, sans framework.';
  vanilla.relatedConceptIds = ['pub-sub'];
}

// Liens croisés existants
const patches = {
  'architecture-metier': {
    relatedConceptIds: ['hexagonal', 'monolithe-modulaire'],
  },
  symfony: { relatedConceptIds: ['lazy-loading', 'repository-pattern'], relatedSkillIds: undefined },
  supabase: { relatedConceptIds: ['auth', 'validation-schema'] },
  deno: { relatedConceptIds: [] },
  python: { relatedConceptIds: ['desktop-development'] },
  nestjs: {
    relatedConceptIds: [
      'monolithe-modulaire',
      'event-bus',
      'ioc-di',
      'cross-cutting-concerns',
      'pub-sub',
      'auth',
      'api-rest',
      'temps-reel',
    ],
  },
  'pipeline-ia-qwote': { relatedConceptIds: ['agent-conversationnel', 'rag'] },
  'stripe-payments': { relatedConceptIds: ['idempotence', 'paiements-en-ligne'] },
  'postgis-geospatial': { relatedConceptIds: ['geolocalisation'] },
  mapbox: { relatedConceptIds: ['geolocalisation'] },
  wordpress: { relatedConceptIds: ['cms'] },
  drupal: { relatedConceptIds: ['cms'] },
  strapi: { relatedConceptIds: ['headless-cms', 'cms'] },
  payload: { relatedConceptIds: ['headless-cms', 'cms'] },
  'lead-technique': {
    relatedConceptIds: ['monolithe-modulaire'],
  },
  'socketio-realtime': { relatedConceptIds: ['event-bus', 'pub-sub', 'temps-reel'] },
  'react-native': { relatedConceptIds: [] },
  'dotnet-framework': {
    relatedConceptIds: ['schema-chemin-donnees', 'action-filters', 'ioc-di', 'separation-of-concerns'],
  },
  'csharp-lang': { relatedConceptIds: ['desktop-development'] },
};

for (const [id, patch] of Object.entries(patches)) {
  const skill = skillById.get(id);
  if (!skill) continue;
  if (patch.relatedConceptIds) {
    skill.relatedConceptIds = [...new Set(patch.relatedConceptIds)].filter((cid) => conceptById.has(cid));
  }
}

// architecture-metier link to new architecture skills via concept monolithe - add related skills to lead
const archMetier = skillById.get('architecture-metier');
if (archMetier) {
  archMetier.relatedConceptIds = ['hexagonal', 'monolithe-modulaire'];
}

const lead = skillById.get('lead-technique');
if (lead) {
  lead.relatedConceptIds = ['monolithe-modulaire'];
}

// Fix symfony doctrine link
const symfony = skillById.get('symfony');
if (symfony) {
  symfony.relatedConceptIds = ['lazy-loading', 'repository-pattern', 'api-rest'];
}

const doctrine = skillById.get('doctrine');
if (doctrine) {
  doctrine.relatedConceptIds = ['repository-pattern'];
}

// Remap all skill concept refs to valid concepts
for (const skill of data.skills) {
  skill.relatedConceptIds = (skill.relatedConceptIds || [])
    .filter((id) => conceptById.has(id))
    .filter((id, i, arr) => arr.indexOf(id) === i);
}

for (const concept of data.concepts) {
  concept.relatedSkillIds = (concept.relatedSkillIds || [])
    .filter((id) => skillById.has(id))
    .filter((id, i, arr) => arr.indexOf(id) === i);
}

// Monolithe modulaire → architectures
const monolithe = conceptById.get('monolithe-modulaire');
if (monolithe) {
  monolithe.relatedSkillIds = [
    ...new Set([
      ...(monolithe.relatedSkillIds || []),
      'nestjs',
      'turborepo',
      'nx',
      'architecture-metier',
      'architecture-applicative',
      'architecture-logicielle',
      'lead-technique',
    ]),
  ].filter((id) => skillById.has(id));
}

data.concepts.sort((a, b) => a.order - b.order);

writeFileSync(path, JSON.stringify(data, null, 2));
console.log('Dossier enrichi:', data.skills.length, 'skills,', data.concepts.length, 'concepts');
