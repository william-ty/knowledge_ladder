import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const ladderPath = join(root, 'data', 'ladder.json');
const enDir = join(root, 'data', 'i18n');
const enPath = join(enDir, 'en.json');
const clientEnPath = join(root, 'client', 'src', 'i18n', 'en.ladder.json');

const ladder = JSON.parse(readFileSync(ladderPath, 'utf8'));

const phases = {
  need: 'Analysis (specification & scoping)',
  design: 'Design (architecture, modelling & UX/UI wireframes and mockups)',
  development: 'Implementation (programming)',
  ai: 'AI (integration & workflows)',
  quality: 'Validation (testing & quality)',
  infra: 'Delivery (infra & deployment)',
};

const layers = {
  product: 'Product / Business',
  frontend: 'Web frontend',
  mobile: 'Mobile',
  backend: 'Backend / API',
  data: 'Data',
  infra: 'Infra / DevOps',
  'ai-ml': 'AI / ML',
  tools: 'Tools & IDE',
};

const categories = {
  async: 'async',
  architecture: 'architecture',
  data: 'data',
  resilience: 'resilience',
  observability: 'observability',
  security: 'security',
  general: 'general',
  frontend: 'frontend',
  quality: 'quality',
  ai: 'ai',
  realtime: 'realtime',
  tooling: 'tooling',
};

let skillOverrides = {};
let conceptOverrides = {};

const overridesPath = join(root, 'scripts', 'i18n', 'en-overrides.json');
if (existsSync(overridesPath)) {
  const overrides = JSON.parse(readFileSync(overridesPath, 'utf8'));
  skillOverrides = overrides.skills || {};
  conceptOverrides = overrides.concepts || {};
}

function skillEn(skill) {
  const o = skillOverrides[skill.id];
  if (o?.title && o?.description) {
    return { title: o.title, description: o.description };
  }
  return {
    title: o?.title || skill.title,
    description: o?.description || skill.description,
  };
}

function conceptEn(concept) {
  const o = conceptOverrides[concept.id];
  const cat = o?.category || categories[concept.category] || concept.category;
  if (o?.title && o?.description) {
    return { title: o.title, description: o.description, category: cat };
  }
  return {
    title: o?.title || concept.title,
    description: o?.description || concept.description,
    category: cat,
  };
}

mkdirSync(enDir, { recursive: true });

const en = {
  phases,
  layers,
  categories,
  skills: Object.fromEntries(ladder.skills.map((s) => [s.id, skillEn(s)])),
  concepts: Object.fromEntries(ladder.concepts.map((c) => [c.id, conceptEn(c)])),
};

const json = JSON.stringify(en, null, 2);
writeFileSync(enPath, json);
mkdirSync(dirname(clientEnPath), { recursive: true });
writeFileSync(clientEnPath, json);
console.log('Wrote', enPath);
console.log('Wrote', clientEnPath);
