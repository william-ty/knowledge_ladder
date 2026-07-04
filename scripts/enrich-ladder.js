import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const path = join(root, 'data', 'ladder.json');
const data = JSON.parse(readFileSync(path, 'utf8'));

const phaseMap = {
  specs: 'need',
  deploy: 'infra',
  cicd: 'infra',
  'ai-pipelines': 'ai',
};

data.phases = [
  { id: 'need', label: 'Analyse (spécification & cadrage)', order: 1 },
  { id: 'design', label: 'Conception (architecture, modélisation & maquettes UX/UI)', order: 2 },
  { id: 'development', label: 'Réalisation (programmation)', order: 3 },
  { id: 'ai', label: 'IA (intégration & workflows)', order: 4 },
  { id: 'quality', label: 'Validation (tests & qualité)', order: 5 },
  { id: 'infra', label: 'Livraison (infra & déploiement)', order: 6 },
];

if (!data.layers.some((l) => l.id === 'tools')) {
  data.layers.push({ id: 'tools', label: 'Outils & IDE', order: 8 });
}

for (const skill of data.skills) {
  if (phaseMap[skill.phaseId]) skill.phaseId = phaseMap[skill.phaseId];
}

const additions = [
  { id: 'clickup', title: 'ClickUp', description: 'Gestion de projet et suivi Agile — sprints, tâches, coordination client Arpejio.', docUrl: 'https://clickup.com/', phaseId: 'need', layerId: 'product', relatedConceptIds: [] },
  { id: 'whimsical', title: 'Whimsical', description: 'Wireframes et diagrammes rapides pour cadrer un besoin avant maquettes Figma.', docUrl: 'https://whimsical.com/', phaseId: 'need', layerId: 'product', relatedConceptIds: [] },
  { id: 'php', title: 'PHP', description: 'Langage backend — Symfony, WordPress, Drupal, APIs sur mesure.', docUrl: 'https://www.php.net/docs.php', phaseId: 'development', layerId: 'backend', relatedConceptIds: [] },
  { id: 'java', title: 'Java', description: 'POO, services distribués — formation CDAD, écosystème enterprise.', docUrl: 'https://docs.oracle.com/en/java/', phaseId: 'development', layerId: 'backend', relatedConceptIds: [] },
  { id: 'jax-rs', title: 'JAX-RS', description: 'API REST Java — ressources, annotations, services HTTP standards.', docUrl: 'https://jakarta.ee/specifications/restful-ws/', phaseId: 'development', layerId: 'backend', relatedConceptIds: [] },
  { id: 'spring', title: 'Spring', description: 'Framework Java — DI, MVC, Boot (connu, à approfondir).', docUrl: 'https://spring.io/projects/spring-boot', phaseId: 'development', layerId: 'backend', relatedConceptIds: ['ioc-di'] },
  { id: 'laravel', title: 'Laravel', description: 'Framework PHP MVC — écosystème Eloquent, routing (connu).', docUrl: 'https://laravel.com/docs', phaseId: 'development', layerId: 'backend', relatedConceptIds: [] },
  { id: 'javascript', title: 'JavaScript', description: 'Langage du web — DOM, async, modules ES, base de toute la stack front/back Node.', docUrl: 'https://developer.mozilla.org/fr/docs/Web/JavaScript', phaseId: 'development', layerId: 'frontend', relatedConceptIds: [] },
  { id: 'jquery', title: 'jQuery', description: 'Manipulation DOM et AJAX — CEGI Santé, legacy ASP.NET + TypeScript.', docUrl: 'https://api.jquery.com/', phaseId: 'development', layerId: 'frontend', relatedConceptIds: ['ajax-concept'] },
  { id: 'sass', title: 'SASS / SCSS', description: 'CSS avec variables, nesting et mixins — Interax, Drupal, thèmes custom.', docUrl: 'https://sass-lang.com/documentation/', phaseId: 'development', layerId: 'frontend', relatedConceptIds: [] },
  { id: 'postcss', title: 'PostCSS', description: 'Transformations CSS — autoprefixer, pipeline build front moderne.', docUrl: 'https://postcss.org/', phaseId: 'development', layerId: 'frontend', relatedConceptIds: [] },
  { id: 'normalize-css', title: 'Normalize.css', description: 'Reset CSS cross-browser cohérent avant design system.', docUrl: 'https://necolas.github.io/normalize.css/', phaseId: 'development', layerId: 'frontend', relatedConceptIds: [] },
  { id: 'ajax', title: 'AJAX', description: 'Requêtes async navigateur — XMLHttpRequest, fetch, apps legacy.', docUrl: 'https://developer.mozilla.org/fr/docs/Web/Guide/AJAX', phaseId: 'development', layerId: 'frontend', relatedConceptIds: ['ajax-concept'] },
  { id: 'api-platform', title: 'API Platform', description: 'API REST/GraphQL auto-générées depuis entités Symfony/Doctrine.', docUrl: 'https://api-platform.com/docs/', phaseId: 'development', layerId: 'backend', relatedConceptIds: [] },
  { id: 'mapbox', title: 'Mapbox', description: 'Cartographie interactive — tuiles, géolocalisation, visualisation maps.', docUrl: 'https://docs.mapbox.com/', phaseId: 'development', layerId: 'frontend', relatedConceptIds: [] },
  { id: 'drupal', title: 'Drupal 9+', description: 'CMS enterprise — catalogues custom, modules PHP, SASS artisanal.', docUrl: 'https://www.drupal.org/docs', phaseId: 'development', layerId: 'frontend', relatedConceptIds: [] },
  { id: 'mysql', title: 'MySQL', description: 'BDD relationnelle LAMP — Diatem, WordPress, projets PHP historiques.', docUrl: 'https://dev.mysql.com/doc/', phaseId: 'development', layerId: 'data', relatedConceptIds: [] },
  { id: 'mariadb', title: 'MariaDB', description: 'Fork MySQL compatible — hébergement et apps open source.', docUrl: 'https://mariadb.com/kb/en/documentation/', phaseId: 'development', layerId: 'data', relatedConceptIds: [] },
  { id: 'postgresql', title: 'PostgreSQL', description: 'BDD relationnelle avancée — PostGIS, Prisma, prod Kosmolab/Mapadora.', docUrl: 'https://www.postgresql.org/docs/', phaseId: 'development', layerId: 'data', relatedConceptIds: [] },
  { id: 'webpack', title: 'Webpack', description: 'Bundler modules — assets, code splitting (connu, alternative à Vite).', docUrl: 'https://webpack.js.org/concepts/', phaseId: 'development', layerId: 'frontend', relatedConceptIds: [] },
  { id: 'transcrypt', title: 'Transcrypt', description: 'Transpile Python → JS — tooling récent exploré.', docUrl: 'https://transcrypt.org/', phaseId: 'development', layerId: 'backend', relatedConceptIds: [] },
  { id: 'postman', title: 'Postman', description: 'Explorer, tester et documenter des APIs — collections partageables.', docUrl: 'https://learning.postman.com/docs/getting-started/introduction/', phaseId: 'quality', layerId: 'tools', relatedConceptIds: [] },
  { id: 'integration-continue', title: 'Intégration continue', description: 'Automatiser build et tests à chaque commit — GitLab CI, GitHub Actions.', docUrl: 'https://docs.github.com/en/actions', phaseId: 'infra', layerId: 'infra', relatedConceptIds: ['idempotence'] },
  { id: 'git', title: 'Git', description: 'Versionnement distribué — branches, merge, workflow quotidien.', docUrl: 'https://git-scm.com/doc', phaseId: 'infra', layerId: 'tools', relatedConceptIds: [] },
  { id: 'github', title: 'GitHub', description: 'Hébergement Git, PR, Actions CI, collaboration open source.', docUrl: 'https://docs.github.com/', phaseId: 'infra', layerId: 'tools', relatedConceptIds: [] },
  { id: 'apache', title: 'Apache HTTP', description: 'Serveur web historique — virtual hosts, modules, déploiement LAMP.', docUrl: 'https://httpd.apache.org/docs/', phaseId: 'infra', layerId: 'infra', relatedConceptIds: [] },
  { id: 'nginx-standalone', title: 'Nginx', description: 'Reverse proxy et serveur static — prod Mapadora, VPS, load balancing.', docUrl: 'https://nginx.org/en/docs/', phaseId: 'infra', layerId: 'infra', relatedConceptIds: [] },
  { id: 'vertex-ai', title: 'Google Vertex AI', description: 'Plateforme ML/LLM cloud Google (connu, à explorer).', docUrl: 'https://cloud.google.com/vertex-ai/docs', phaseId: 'ai', layerId: 'ai-ml', relatedConceptIds: [] },
  { id: 'vscode', title: 'VS Code', description: 'IDE daily driver — extensions, debug, multi-stack TypeScript/PHP/C#.', docUrl: 'https://code.visualstudio.com/docs', phaseId: 'development', layerId: 'tools', relatedConceptIds: [] },
  { id: 'visual-studio', title: 'Visual Studio', description: 'IDE .NET — debug, profilage, CEGI Santé Azure.', docUrl: 'https://learn.microsoft.com/en-us/visualstudio/', phaseId: 'development', layerId: 'tools', relatedConceptIds: [] },
  { id: 'dbeaver', title: 'DBeaver', description: 'Client SQL universel — PostgreSQL, MySQL, exploration schémas.', docUrl: 'https://dbeaver.io/docs/', phaseId: 'development', layerId: 'tools', relatedConceptIds: [] },
  { id: 'heidisql', title: 'HeidiSQL', description: 'Administration MySQL/MariaDB légère sous Windows.', docUrl: 'https://www.heidisql.com/help.php', phaseId: 'development', layerId: 'tools', relatedConceptIds: [] },
  { id: 'toad', title: 'Toad', description: 'Client SQL enterprise — requêtes, scripts, admin BDD.', docUrl: 'https://www.quest.com/toad/', phaseId: 'development', layerId: 'tools', relatedConceptIds: [] },
  { id: 'laragon', title: 'Laragon', description: 'Stack dev local Windows — PHP, MySQL, Apache/Nginx rapide.', docUrl: 'https://laragon.org/docs/', phaseId: 'development', layerId: 'tools', relatedConceptIds: [] },
  { id: 'csharp-lang', title: 'C#', description: 'Langage .NET — WinForms, ASP.NET, Azure, apps métier santé.', docUrl: 'https://learn.microsoft.com/en-us/dotnet/csharp/', phaseId: 'development', layerId: 'backend', relatedConceptIds: [] },
  { id: 'expressjs', title: 'Express.js', description: 'Framework HTTP minimal Node — Mapadora API, middlewares, routing.', docUrl: 'https://expressjs.com/', phaseId: 'development', layerId: 'backend', relatedConceptIds: [] },
  { id: 'reactjs', title: 'React.js', description: 'Bibliothèque UI composants — hooks, écosystème Next/Vite/React Native.', docUrl: 'https://react.dev/', phaseId: 'development', layerId: 'frontend', relatedConceptIds: ['react-provider'] },
  { id: 'expo-standalone', title: 'Expo', description: 'Toolchain React Native — build, OTA, modules natifs simplifiés.', docUrl: 'https://docs.expo.dev/', phaseId: 'development', layerId: 'mobile', relatedConceptIds: [] },
];

const conceptAdditions = [
  { id: 'ajax-concept', title: 'AJAX (pattern)', description: 'Mettre à jour le DOM sans rechargement — fondation des SPA modernes.', docUrl: 'https://developer.mozilla.org/fr/docs/Web/Guide/AJAX', order: 34, category: 'frontend', relatedSkillIds: ['ajax', 'jquery'] },
  { id: 'patch-package', title: 'patch-package', description: 'Corriger node_modules de façon reproductible via des patches versionnés.', docUrl: 'https://github.com/ds300/patch-package', order: 35, category: 'tooling', relatedSkillIds: [] },
];

const existingSkillIds = new Set(data.skills.map((s) => s.id));
for (const skill of additions) {
  if (!existingSkillIds.has(skill.id)) {
    data.skills.push(skill);
    existingSkillIds.add(skill.id);
  }
}

const existingConceptIds = new Set(data.concepts.map((c) => c.id));
for (const concept of conceptAdditions) {
  if (!existingConceptIds.has(concept.id)) {
    data.concepts.push(concept);
    existingConceptIds.add(concept.id);
  }
}

writeFileSync(path, JSON.stringify(data, null, 2));
console.log('Updated:', data.skills.length, 'skills', data.concepts.length, 'concepts', data.phases.length, 'phases');
