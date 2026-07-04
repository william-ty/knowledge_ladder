import type { Locale } from '../i18n/ui';

export interface SoftSkillExperience {
  title: string;
  period: string;
  context: string;
}

export interface SoftSkill {
  id: string;
  title: string;
  description: string;
  experiences: SoftSkillExperience[];
}

const SOFT_SKILLS: Record<Locale, SoftSkill[]> = {
  en: [
    {
      id: 'client-relations',
      title: 'Client relations & communication',
      description:
        'Direct client work, expectation setting, demos, and iterative feedback loops across freelance engagements.',
      experiences: [
        {
          title: 'Arpejio — freelance client delivery',
          period: '2021 — present',
          context:
            'End-to-end client-facing work: scoping, progress updates, handoffs, and post-launch follow-up — details per project TBD.',
        },
        {
          title: 'Agency ↔ client coordination',
          period: 'Placeholder',
          context: 'Bridging technical and non-technical stakeholders on web & mobile builds.',
        },
      ],
    },
    {
      id: 'technical-leadership',
      title: 'Technical leadership',
      description:
        'Stack choices, architecture decisions, code reviews, and guiding small teams through delivery.',
      experiences: [
        {
          title: 'Tech lead — 10+ Arpejio projects',
          period: '2021 — present',
          context:
            'Led technical direction on multiple products from MVP to production — project list to be expanded.',
        },
        {
          title: 'Kosmolab / Qwote',
          period: 'Placeholder',
          context: 'Architecture and delivery leadership on flagship SaaS products — specifics TBD.',
        },
      ],
    },
    {
      id: 'agile-facilitation',
      title: 'Agile facilitation',
      description:
        'Sprint planning, backlog refinement, incremental delivery, and keeping momentum with short feedback cycles.',
      experiences: [
        {
          title: 'Sprint leadership (Scrum)',
          period: 'Ongoing',
          context:
            'Ran sprints and ceremonies with clients and small dev teams — formats and tools (ClickUp) TBD per engagement.',
        },
      ],
    },
    {
      id: 'team-coordination',
      title: 'Team coordination',
      description:
        'Aligning designers, developers, and clients on scope, priorities, and unblockers across remote setups.',
      experiences: [
        {
          title: 'Distributed team workflows',
          period: 'Ongoing',
          context: 'Slack, ClickUp, async updates — coordination patterns across France & remote TBD.',
        },
      ],
    },
    {
      id: 'mentoring',
      title: 'Mentoring & knowledge sharing',
      description:
        'Onboarding developers, sharing patterns, and raising code quality through reviews and pair work.',
      experiences: [
        {
          title: 'Junior dev onboarding',
          period: 'Placeholder',
          context: 'Mentoring on React, Node, and project conventions — examples to be added.',
        },
      ],
    },
    {
      id: 'product-thinking',
      title: 'Product thinking',
      description:
        'Translating business goals into feasible scope, trade-offs, and a roadmap developers can execute.',
      experiences: [
        {
          title: 'MVP → production scoping',
          period: 'Ongoing',
          context:
            'Functional scoping and SaaS product decisions (Qwote, Kosmolab Premium) — case studies TBD.',
        },
      ],
    },
    {
      id: 'bilingual',
      title: 'Bilingual communication (FR / EN)',
      description:
        'Working with French and international clients, documentation, and demos in both languages.',
      experiences: [
        {
          title: 'International client work',
          period: 'Ongoing',
          context: 'Bilingual product delivery and technical communication — client examples TBD.',
        },
      ],
    },
    {
      id: 'problem-solving',
      title: 'Problem solving under pressure',
      description:
        'Debugging production issues, tight deadlines, and finding pragmatic fixes without over-engineering.',
      experiences: [
        {
          title: 'Production incidents & hotfixes',
          period: 'Placeholder',
          context: 'On-call style troubleshooting on live apps — incidents to document.',
        },
      ],
    },
  ],
  fr: [
    {
      id: 'client-relations',
      title: 'Relation client & communication',
      description:
        'Travail direct client, cadrage des attentes, démos et boucles de feedback itératives en freelance.',
      experiences: [
        {
          title: 'Arpejio — livraison client freelance',
          period: '2021 — aujourd’hui',
          context:
            'Mission bout en bout côté client : cadrage, suivi, livraisons et post-lancement — détails par projet à compléter.',
        },
        {
          title: 'Coordination agence ↔ client',
          period: 'Placeholder',
          context: 'Interface entre parties prenantes techniques et métier sur projets web & mobile.',
        },
      ],
    },
    {
      id: 'technical-leadership',
      title: 'Leadership technique',
      description:
        'Choix de stack, décisions d’architecture, revues de code et pilotage de petites équipes.',
      experiences: [
        {
          title: 'Lead technique — 10+ projets Arpejio',
          period: '2021 — aujourd’hui',
          context:
            'Direction technique sur plusieurs produits du MVP à la prod — liste de projets à développer.',
        },
        {
          title: 'Kosmolab / Qwote',
          period: 'Placeholder',
          context: 'Pilotage architecture et livraison sur produits SaaS phares — détails TBD.',
        },
      ],
    },
    {
      id: 'agile-facilitation',
      title: 'Facilitation Agile',
      description:
        'Planification de sprints, backlog, livraisons incrémentales et rythme de feedback court.',
      experiences: [
        {
          title: 'Pilotage de sprints (Scrum)',
          period: 'En cours',
          context:
            'Animation de sprints et cérémonies avec clients et petites équipes — détails par mission TBD.',
        },
      ],
    },
    {
      id: 'team-coordination',
      title: 'Coordination d’équipe',
      description:
        'Aligner designers, développeurs et clients sur le périmètre, les priorités et les blocages en remote.',
      experiences: [
        {
          title: 'Workflows d’équipe distribuée',
          period: 'En cours',
          context: 'Slack, ClickUp, suivi async — patterns de coordination France & remote à documenter.',
        },
      ],
    },
    {
      id: 'mentoring',
      title: 'Mentorat & partage de connaissances',
      description:
        'Onboarding de développeurs, transmission de patterns et montée en qualité via revues et pair programming.',
      experiences: [
        {
          title: 'Onboarding dev junior',
          period: 'Placeholder',
          context: 'Accompagnement React, Node et conventions projet — exemples à ajouter.',
        },
      ],
    },
    {
      id: 'product-thinking',
      title: 'Vision produit',
      description:
        'Traduire les objectifs métier en périmètre faisable, arbitrages et roadmap exécutable.',
      experiences: [
        {
          title: 'Cadrage MVP → production',
          period: 'En cours',
          context:
            'Cadrage fonctionnel et décisions produit SaaS (Qwote, Kosmolab Premium) — cas concrets TBD.',
        },
      ],
    },
    {
      id: 'bilingual',
      title: 'Communication bilingue (FR / EN)',
      description:
        'Travail avec clients français et internationaux, documentation et démos dans les deux langues.',
      experiences: [
        {
          title: 'Missions client international',
          period: 'En cours',
          context: 'Livraison produit et communication technique bilingue — exemples clients TBD.',
        },
      ],
    },
    {
      id: 'problem-solving',
      title: 'Résolution de problèmes sous pression',
      description:
        'Incidents prod, deadlines serrées et correctifs pragmatiques sans sur-ingénierie.',
      experiences: [
        {
          title: 'Incidents production & hotfixes',
          period: 'Placeholder',
          context: 'Dépannage sur applications live — incidents à documenter.',
        },
      ],
    },
  ],
};

export function getSoftSkills(locale: Locale): SoftSkill[] {
  return SOFT_SKILLS[locale];
}
