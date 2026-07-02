import { readFileSync, writeFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const path = join(dirname(fileURLToPath(import.meta.url)), '..', 'data', 'ladder.json');
const data = JSON.parse(readFileSync(path, 'utf8'));

const REMOVE_IDS = new Set([
  'docker-compose',
  'nginx-pm2-linux',
  'postgresql-prisma',
  'nginx-standalone',
  'expressjs',
  'node-express',
  'reactjs',
  'react-nextjs',
  'expo-standalone',
  'react-native-expo',
  'symfony-php',
  'tanstack-query-mobile',
  'tailwind-shadcn',
  'gsap-threejs',
  'dotnet-azure',
  'cms-wordpress-strapi',
]);

const replacements = [
  {
    id: 'docker',
    title: 'Docker',
    description: 'Conteneurisation et orchestration locale — images, Compose, déploiements reproductibles.',
    docUrl: 'https://docs.docker.com/get-started/',
    phaseId: 'infra',
    layerId: 'infra',
    relatedConceptIds: [],
  },
  {
    id: 'nginx',
    title: 'Nginx',
    description: 'Reverse proxy, serveur static et load balancing — prod Mapadora, VPS.',
    docUrl: 'https://nginx.org/en/docs/',
    phaseId: 'infra',
    layerId: 'infra',
    relatedConceptIds: [],
  },
  {
    id: 'pm2',
    title: 'PM2',
    description: 'Process manager Node.js — clusters, restart auto, logs en production.',
    docUrl: 'https://pm2.keymetrics.io/docs/usage/quick-start/',
    phaseId: 'infra',
    layerId: 'infra',
    relatedConceptIds: [],
  },
  {
    id: 'linux',
    title: 'Linux',
    description: 'Administration serveur — permissions, systemd, déploiement VPS.',
    docUrl: 'https://ubuntu.com/server/docs',
    phaseId: 'infra',
    layerId: 'infra',
    relatedConceptIds: [],
  },
  {
    id: 'prisma',
    title: 'Prisma',
    description: 'ORM TypeScript — schéma, migrations, client typé (Kosmolab, Qwote).',
    docUrl: 'https://www.prisma.io/docs',
    phaseId: 'development',
    layerId: 'data',
    relatedConceptIds: ['validation-schema'],
  },
  {
    id: 'nodejs',
    title: 'Node.js',
    description: 'Runtime JavaScript serveur — HTTP natif, streams, écosystème npm.',
    docUrl: 'https://nodejs.org/api/http.html',
    phaseId: 'development',
    layerId: 'backend',
    relatedConceptIds: ['backpressure', 'event-emitter'],
  },
  {
    id: 'express',
    title: 'Express.js',
    description: 'Framework HTTP minimal — middlewares, routing (Mapadora API).',
    docUrl: 'https://expressjs.com/',
    phaseId: 'development',
    layerId: 'backend',
    relatedConceptIds: ['backpressure', 'event-emitter'],
  },
  {
    id: 'react',
    title: 'React',
    description: 'Bibliothèque UI — hooks, composition, écosystème web/mobile.',
    docUrl: 'https://react.dev/',
    phaseId: 'development',
    layerId: 'frontend',
    relatedConceptIds: ['react-provider', 'event-bus'],
  },
  {
    id: 'nextjs',
    title: 'Next.js',
    description: 'Framework React full-stack — SSR, routing, prod Kosmolab/Arpejio.',
    docUrl: 'https://nextjs.org/docs',
    phaseId: 'development',
    layerId: 'frontend',
    relatedConceptIds: [],
  },
  {
    id: 'react-native',
    title: 'React Native',
    description: 'Apps mobiles natives via React — production, Bluetooth, WebRTC.',
    docUrl: 'https://reactnative.dev/docs/getting-started',
    phaseId: 'development',
    layerId: 'mobile',
    relatedConceptIds: ['webrtc'],
  },
  {
    id: 'expo',
    title: 'Expo',
    description: 'Toolchain RN — builds, OTA updates, modules natifs simplifiés.',
    docUrl: 'https://docs.expo.dev/',
    phaseId: 'development',
    layerId: 'mobile',
    relatedConceptIds: [],
  },
  {
    id: 'symfony',
    title: 'Symfony',
    description: 'Framework PHP — API REST Interax, Doctrine, modules enterprise.',
    docUrl: 'https://symfony.com/doc/current/index.html',
    phaseId: 'development',
    layerId: 'backend',
    relatedConceptIds: ['lazy-dependency'],
  },
  {
    id: 'tailwind',
    title: 'Tailwind CSS',
    description: 'Utility-first CSS — design rapide, tokens, responsive (Qwote, Vite/React).',
    docUrl: 'https://tailwindcss.com/docs',
    phaseId: 'development',
    layerId: 'frontend',
    relatedConceptIds: [],
  },
  {
    id: 'shadcn-ui',
    title: 'shadcn/ui',
    description: 'Composants React accessibles — Radix + Tailwind, copier-coller personnalisable.',
    docUrl: 'https://ui.shadcn.com/',
    phaseId: 'development',
    layerId: 'frontend',
    relatedConceptIds: [],
  },
  {
    id: 'gsap',
    title: 'GSAP',
    description: 'Animations web — scroll, timeline, motion design sites vitrines.',
    docUrl: 'https://gsap.com/docs/v3/',
    phaseId: 'development',
    layerId: 'frontend',
    relatedConceptIds: [],
  },
  {
    id: 'threejs',
    title: 'Three.js',
    description: 'WebGL 3D — scènes immersives, expériences front créatives.',
    docUrl: 'https://threejs.org/docs/',
    phaseId: 'development',
    layerId: 'frontend',
    relatedConceptIds: [],
  },
  {
    id: 'dotnet',
    title: '.NET',
    description: 'Stack C# enterprise — ASP.NET, ViewModels, modules santé CEGI.',
    docUrl: 'https://learn.microsoft.com/en-us/dotnet/',
    phaseId: 'development',
    layerId: 'backend',
    relatedConceptIds: [
      'ioc-di',
      'repository-pattern',
      'unit-of-work',
      'ef-mapping',
      'dbcontext',
      'configure-await',
      'cancellation-token',
      'schema-chemin-donnees',
      'cross-cutting-concerns',
      'action-filters',
    ],
  },
  {
    id: 'azure',
    title: 'Azure',
    description: 'Cloud Microsoft — DevOps, hébergement, CI/CD projet CEGI.',
    docUrl: 'https://learn.microsoft.com/en-us/azure/',
    phaseId: 'infra',
    layerId: 'infra',
    relatedConceptIds: [],
  },
  {
    id: 'wordpress',
    title: 'WordPress',
    description: 'CMS éditorial — sites clients, thèmes sur mesure, intégrations PHP.',
    docUrl: 'https://developer.wordpress.org/',
    phaseId: 'development',
    layerId: 'frontend',
    relatedConceptIds: [],
  },
  {
    id: 'strapi',
    title: 'Strapi',
    description: 'Headless CMS Node.js — API contenu, back-office clients.',
    docUrl: 'https://docs.strapi.io/',
    phaseId: 'development',
    layerId: 'backend',
    relatedConceptIds: [],
  },
  {
    id: 'payload',
    title: 'Payload CMS',
    description: 'CMS TypeScript headless — admin React, collections typées.',
    docUrl: 'https://payloadcms.com/docs',
    phaseId: 'development',
    layerId: 'backend',
    relatedConceptIds: [],
  },
];

data.skills = data.skills.filter((s) => !REMOVE_IDS.has(s.id));

const byId = new Map(data.skills.map((s) => [s.id, s]));
for (const skill of replacements) {
  if (byId.has(skill.id)) {
    Object.assign(byId.get(skill.id), skill);
  } else {
    data.skills.push(skill);
    byId.set(skill.id, skill);
  }
}

const idMap = {
  'postgresql-prisma': 'prisma',
  'node-express': 'nodejs',
  expressjs: 'express',
  reactjs: 'react',
  'react-nextjs': 'nextjs',
  'react-native-expo': 'react-native',
  'expo-standalone': 'expo',
  'symfony-php': 'symfony',
  'nginx-pm2-linux': 'nginx',
  'nginx-standalone': 'nginx',
  'tanstack-query-mobile': 'tanstack-query',
  'docker-compose': 'docker',
  'tailwind-shadcn': 'tailwind',
  'gsap-threejs': 'gsap',
  'dotnet-azure': 'dotnet',
  'cms-wordpress-strapi': 'wordpress',
};

function remapId(id) {
  return idMap[id] || id;
}

for (const skill of data.skills) {
  skill.relatedConceptIds = (skill.relatedConceptIds || []).map(remapId).filter((id, i, arr) => arr.indexOf(id) === i);
}

for (const concept of data.concepts) {
  concept.relatedSkillIds = (concept.relatedSkillIds || [])
    .map(remapId)
    .filter((id) => byId.has(id))
    .filter((id, i, arr) => arr.indexOf(id) === i);
}

writeFileSync(path, JSON.stringify(data, null, 2));
console.log('Cleanup done:', data.skills.length, 'skills');
