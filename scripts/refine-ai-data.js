import { readFileSync, writeFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const path = join(dirname(fileURLToPath(import.meta.url)), '..', 'data', 'ladder.json');
const data = JSON.parse(readFileSync(path, 'utf8'));

const REMOVE_IDS = new Set([
  'ci-quality-gates',
  'mongodb',
  'firebase',
  'mysql',
  'vertex-ai',
  'supabase-baas',
]);

const NEW_SKILLS = [
  {
    id: 'supabase',
    title: 'Supabase',
    description:
      'PostgreSQL managé — auth, RLS, stockage, Edge Functions. BDD et backend Qwote.',
    docUrl: 'https://supabase.com/docs',
    phaseId: 'development',
    layerId: 'data',
    relatedConceptIds: [],
  },
  {
    id: 'grafana',
    title: 'Grafana',
    description: 'Dashboards et monitoring — métriques, alertes, visualisation infra et apps.',
    docUrl: 'https://grafana.com/docs/grafana/latest/',
    phaseId: 'infra',
    layerId: 'infra',
    relatedConceptIds: [],
  },
  {
    id: 'ollama',
    title: 'Ollama',
    description:
      'Inférence locale de LLM — déploiement et intégration de modèles quantifiés (Qwen, Gemma) sur GPU RTX 3090 24 Go.',
    docUrl: 'https://ollama.com/',
    phaseId: 'ai',
    layerId: 'ai-ml',
    relatedConceptIds: ['rag', 'mcp'],
  },
  {
    id: 'pytorch',
    title: 'PyTorch',
    description: 'Framework deep learning — entraînement, inférence et expérimentation modèles sur GPU local.',
    docUrl: 'https://pytorch.org/docs/stable/index.html',
    phaseId: 'ai',
    layerId: 'ai-ml',
    relatedConceptIds: [],
  },
  {
    id: 'huggingface',
    title: 'Hugging Face',
    description:
      'Hub et transformers — modèles open source, pipelines NLP/vision, Stable Diffusion, Gemma, Qwen.',
    docUrl: 'https://huggingface.co/docs',
    phaseId: 'ai',
    layerId: 'ai-ml',
    relatedConceptIds: ['rag'],
  },
  {
    id: 'inference-locale-ia',
    title: 'Inférence IA locale',
    description:
      'Déploiement local, intégration et inférence de modèles quantifiés (Qwen, Gemma, Stable Diffusion) avec Ollama, PyTorch et Hugging Face — environnement GPU RTX 3090 24 Go VRAM.',
    docUrl: 'https://ollama.com/',
    phaseId: 'ai',
    layerId: 'ai-ml',
    relatedConceptIds: ['rag'],
  },
  {
    id: 'rag-prototyping',
    title: 'RAG',
    description:
      'Prototypage RAG en TypeScript — ingestion, embeddings, recherche sémantique de documents et génération de réponses contextualisées.',
    docUrl: 'https://www.pinecone.io/learn/retrieval-augmented-generation/',
    phaseId: 'ai',
    layerId: 'ai-ml',
    relatedConceptIds: ['rag', 'mcp'],
  },
  {
    id: 'mcp-prototyping',
    title: 'MCP',
    description:
      'Model Context Protocol — exposition d\'outils métier consommables par un assistant IA, prototypage TypeScript.',
    docUrl: 'https://modelcontextprotocol.io/',
    phaseId: 'ai',
    layerId: 'ai-ml',
    relatedConceptIds: ['mcp', 'rag'],
  },
  {
    id: 'openrouter',
    title: 'OpenRouter',
    description: 'Agrégateur de modèles LLM — routage multi-fournisseurs pour prototypage et expérimentation.',
    docUrl: 'https://openrouter.ai/docs',
    phaseId: 'ai',
    layerId: 'ai-ml',
    relatedConceptIds: [],
  },
  {
    id: 'replicate',
    title: 'Replicate',
    description: 'API modèles ML cloud — inférence image/texte, veille et prototypage rapide.',
    docUrl: 'https://replicate.com/docs',
    phaseId: 'ai',
    layerId: 'ai-ml',
    relatedConceptIds: [],
  },
  {
    id: 'cursor',
    title: 'Cursor',
    description: 'IDE IA-first — agents, édition contextuelle, prototypage accéléré au quotidien.',
    docUrl: 'https://docs.cursor.com/',
    phaseId: 'development',
    layerId: 'tools',
    relatedConceptIds: [],
  },
  {
    id: 'ai-dev-assistants',
    title: 'Assistants IA de développement',
    description:
      'Outils de développement IA — Claude Code, Cline, RooCode, Bolt, Antigravity, Windsurf. Prototypage, veille, expérimentation et développement assisté.',
    docUrl: 'https://docs.anthropic.com/en/docs/claude-code',
    phaseId: 'development',
    layerId: 'tools',
    relatedConceptIds: [],
  },
];

const NEW_CONCEPTS = [
  {
    id: 'rag',
    title: 'RAG (Retrieval Augmented Generation)',
    description:
      'Enrichir un LLM avec des documents indexés — ingestion, chunking, embeddings, recherche sémantique.',
    docUrl: 'https://www.pinecone.io/learn/retrieval-augmented-generation/',
    order: 42,
    category: 'ai',
    relatedSkillIds: ['rag-prototyping', 'huggingface', 'ollama', 'inference-locale-ia'],
  },
  {
    id: 'mcp',
    title: 'MCP (Model Context Protocol)',
    description:
      'Standard pour connecter des outils et données à un assistant IA — serveurs MCP, outils métier typés.',
    docUrl: 'https://modelcontextprotocol.io/',
    order: 43,
    category: 'ai',
    relatedSkillIds: ['mcp-prototyping', 'rag-prototyping', 'cursor', 'ai-dev-assistants'],
  },
];

const idMap = {
  'supabase-baas': 'supabase',
};

function remapId(id) {
  return idMap[id] || id;
}

data.skills = data.skills.filter((s) => !REMOVE_IDS.has(s.id));

const byId = new Map(data.skills.map((s) => [s.id, s]));

for (const skill of NEW_SKILLS) {
  if (byId.has(skill.id)) {
    Object.assign(byId.get(skill.id), skill);
  } else {
    data.skills.push(skill);
    byId.set(skill.id, skill);
  }
}

// Qwote IA — descriptions enrichies
const pipelineQwote = byId.get('pipeline-ia-qwote');
if (pipelineQwote) {
  pipelineQwote.title = 'Pipeline IA Qwote';
  pipelineQwote.description =
    'Couche IA Qwote — pipeline multi-appels OpenAI pour estimer et générer automatiquement un devis IT structuré. Validation, extraction phases, retry, timeouts, suivi tokens.';
}

const agentQwote = byId.get('agent-ia-conversationnel');
if (agentQwote) {
  agentQwote.title = 'Agents conversationnels Qwote';
  agentQwote.description =
    'Agents pour collecter et affiner les spécifications d\'un projet tech — analyse/résumé de documents, validation du contexte, état de conversation persisté, affinage de devis.';
  agentQwote.relatedConceptIds = ['agent-conversationnel', 'rag'];
}

const openai = byId.get('openai-api');
if (openai) {
  openai.description =
    'API OpenAI — génération, agents, évaluation. Pipeline Qwote, prototypage et intégration prod.';
  openai.relatedConceptIds = ['agent-conversationnel', 'rag'];
}

// Modélisation données — sans NoSQL
const dataModeling = byId.get('data-modeling');
if (dataModeling) {
  dataModeling.description =
    'Concevoir schémas relationnels — normalisation, index, contraintes, modèle métier.';
}

// Concepts
const conceptById = new Map(data.concepts.map((c) => [c.id, c]));

for (const concept of NEW_CONCEPTS) {
  if (conceptById.has(concept.id)) {
    Object.assign(conceptById.get(concept.id), concept);
  } else {
    data.concepts.push(concept);
    conceptById.set(concept.id, concept);
  }
}

const agentConcept = conceptById.get('agent-conversationnel');
if (agentConcept) {
  agentConcept.description =
    'Collecter et affiner un besoin par conversation — prompts structurés, multi-tours, analyse documentaire (Qwote).';
  agentConcept.relatedSkillIds = [
    'pipeline-ia-qwote',
    'agent-ia-conversationnel',
    'openai-api',
    'rag-prototyping',
    'mcp-prototyping',
  ];
}

// Remap relations
for (const skill of data.skills) {
  skill.relatedConceptIds = (skill.relatedConceptIds || [])
    .map(remapId)
    .filter((id) => conceptById.has(id))
    .filter((id, i, arr) => arr.indexOf(id) === i);
}

for (const concept of data.concepts) {
  concept.relatedSkillIds = (concept.relatedSkillIds || [])
    .map(remapId)
    .filter((id) => byId.has(id))
    .filter((id, i, arr) => arr.indexOf(id) === i);
}

writeFileSync(path, JSON.stringify(data, null, 2));
console.log('AI/data refine done:', data.skills.length, 'skills,', data.concepts.length, 'concepts');
