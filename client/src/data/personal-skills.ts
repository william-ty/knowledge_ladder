import type { Locale } from '../i18n/ui';

export interface PersonalExperience {
  title: string;
  period: string;
  context: string;
}

export interface PersonalSkill {
  id: string;
  title: string;
  description: string;
  experiences: PersonalExperience[];
}

const PERSONAL_SKILLS: Record<Locale, PersonalSkill[]> = {
  en: [
    {
      id: 'music',
      title: 'Music & guitar',
      description: 'Self-taught practice, composition, and live jam sessions outside of client work.',
      experiences: [
        {
          title: 'Home studio setup',
          period: 'Ongoing',
          context: 'Recording demos and experimenting with DAW workflows — details to be filled in.',
        },
        {
          title: 'Open mic nights',
          period: 'Placeholder',
          context: 'Occasional performances in Lyon area — venue and dates TBD.',
        },
      ],
    },
    {
      id: 'mountaineering',
      title: 'Hiking & mountaineering',
      description: 'Trail hiking and alpine outings around Lyon, Annecy, and the Alps.',
      experiences: [
        {
          title: 'Weekend alpine hikes',
          period: 'Ongoing',
          context: 'Regular day hikes and multi-day treks — specific routes and peaks TBD.',
        },
        {
          title: 'Mountain club / group outings',
          period: 'Placeholder',
          context: 'Group hikes with friends or local clubs — to be documented.',
        },
      ],
    },
    {
      id: 'board-games',
      title: 'Board games & tabletop RPG',
      description: 'Strategy games, co-op sessions, and long-form RPG campaigns with friends.',
      experiences: [
        {
          title: 'Weekly game nights',
          period: 'Ongoing',
          context: 'Regular sessions — favourite titles and roles TBD.',
        },
        {
          title: 'RPG campaign (GM / player)',
          period: 'Placeholder',
          context: 'Multi-session campaign — system and setting to be added.',
        },
      ],
    },
    {
      id: 'cooking',
      title: 'Cooking',
      description: 'Experimenting with recipes, meal prep, and regional cuisine.',
      experiences: [
        {
          title: 'Home cooking experiments',
          period: 'Ongoing',
          context: 'Everyday cooking and special-occasion menus — signature dishes TBD.',
        },
      ],
    },
    {
      id: 'photography',
      title: 'Photography',
      description: 'Landscape and travel photography, mostly during hikes and trips.',
      experiences: [
        {
          title: 'Alpine & travel shots',
          period: 'Ongoing',
          context: 'Photo sets from hikes and travel — portfolio link TBD.',
        },
      ],
    },
    {
      id: 'languages',
      title: 'Language learning',
      description: 'Building fluency beyond French and English for travel and curiosity.',
      experiences: [
        {
          title: 'Self-study & apps',
          period: 'Ongoing',
          context: 'Daily practice routines — target languages and level TBD.',
        },
      ],
    },
    {
      id: 'fitness',
      title: 'Trail running & fitness',
      description: 'Cardio and strength training to support hiking and general health.',
      experiences: [
        {
          title: 'Trail running',
          period: 'Ongoing',
          context: 'Local trails around Lyon / Annecy — races and personal bests TBD.',
        },
      ],
    },
    {
      id: 'writing',
      title: 'Technical & personal writing',
      description: 'Notes, lexicons, and occasional long-form writing on tech and side interests.',
      experiences: [
        {
          title: 'Personal knowledge base',
          period: 'Ongoing',
          context: 'Ongoing notes and lexicon work — public excerpts TBD.',
        },
      ],
    },
  ],
  fr: [
    {
      id: 'music',
      title: 'Musique & guitare',
      description: 'Pratique autodidacte, composition et sessions live en dehors du travail client.',
      experiences: [
        {
          title: 'Home studio',
          period: 'En cours',
          context: 'Enregistrement de démos et expérimentation DAW — détails à compléter.',
        },
        {
          title: 'Scène ouverte',
          period: 'Placeholder',
          context: 'Performances occasionnelles autour de Lyon — lieux et dates à préciser.',
        },
      ],
    },
    {
      id: 'mountaineering',
      title: 'Randonnée & montagne',
      description: 'Sorties trail et alpine autour de Lyon, Annecy et les Alpes.',
      experiences: [
        {
          title: 'Randonnées alpine le week-end',
          period: 'En cours',
          context: 'Randonnées à la journée et treks — sommets et itinéraires à documenter.',
        },
        {
          title: 'Sorties en groupe / club',
          period: 'Placeholder',
          context: 'Randonnées entre amis ou avec des clubs locaux — à compléter.',
        },
      ],
    },
    {
      id: 'board-games',
      title: 'Jeux de société & JDR',
      description: 'Jeux de stratégie, co-op et campagnes JDR longues avec des amis.',
      experiences: [
        {
          title: 'Soirées jeux hebdomadaires',
          period: 'En cours',
          context: 'Sessions régulières — titres et rôles favoris à préciser.',
        },
        {
          title: 'Campagne JDR (MJ / joueur)',
          period: 'Placeholder',
          context: 'Campagne multi-sessions — système et univers à ajouter.',
        },
      ],
    },
    {
      id: 'cooking',
      title: 'Cuisine',
      description: 'Expérimentation de recettes, meal prep et cuisine régionale.',
      experiences: [
        {
          title: 'Cuisine maison',
          period: 'En cours',
          context: 'Cuisine du quotidien et menus occasionnels — plats signatures TBD.',
        },
      ],
    },
    {
      id: 'photography',
      title: 'Photographie',
      description: 'Photo paysage et voyage, surtout lors des randonnées et déplacements.',
      experiences: [
        {
          title: 'Photos alpine & voyage',
          period: 'En cours',
          context: 'Séries photo lors des randos et voyages — lien portfolio TBD.',
        },
      ],
    },
    {
      id: 'languages',
      title: 'Apprentissage des langues',
      description: 'Progression au-delà du français et de l’anglais, pour le voyage et la curiosité.',
      experiences: [
        {
          title: 'Autoformation & apps',
          period: 'En cours',
          context: 'Pratique quotidienne — langues cibles et niveau à préciser.',
        },
      ],
    },
    {
      id: 'fitness',
      title: 'Trail & fitness',
      description: 'Cardio et musculation pour soutenir la randonnée et la forme générale.',
      experiences: [
        {
          title: 'Trail running',
          period: 'En cours',
          context: 'Trails autour de Lyon / Annecy — courses et records perso TBD.',
        },
      ],
    },
    {
      id: 'writing',
      title: 'Écriture technique & perso',
      description: 'Notes, lexiques et écrits longs occasionnels sur la tech et les centres d’intérêt.',
      experiences: [
        {
          title: 'Base de connaissances perso',
          period: 'En cours',
          context: 'Notes et lexique en cours — extraits publics TBD.',
        },
      ],
    },
  ],
};

export function getPersonalSkills(locale: Locale): PersonalSkill[] {
  return PERSONAL_SKILLS[locale];
}
