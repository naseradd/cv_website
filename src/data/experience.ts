export interface Experience {
  id: string
  company: string
  role: { en: string; fr: string }
  period: { en: string; fr: string }
  current?: boolean
  logo: string
  highlights: { en: string[]; fr: string[] }
  stack: string[]
  description: { en: string; fr: string }
}

export const experiences: Experience[] = [
  {
    id: 'ubisoft',
    company: 'Ubisoft',
    role: {
      en: 'Engineering Team Lead — Rainbow Six Siege',
      fr: 'Engineering Team Lead — Rainbow Six Siege',
    },
    period: { en: 'May 2026 – Present', fr: 'Mai 2026 – aujourd’hui' },
    current: true,
    logo: '/images/logos/ubisoft.png',
    description: {
      fr: 'Je pilote les outils internes de monétisation de Rainbow Six Siege et leur feuille de route.',
      en: 'I lead the team behind Rainbow Six Siege’s internal monetization tools and own the product roadmap.',
    },
    highlights: {
      fr: [
        'Je coordonne sept développeurs front-end, back-end et full-stack et deux designers UX, en collaboration avec le Tech Lead.',
        'J’examine les nouvelles demandes, définis les priorités et suis les fonctionnalités jusqu’à leur mise en production. J’assure aussi le soutien du produit existant.',
      ],
      en: [
        'I coordinate seven front-end, back-end and full-stack developers and two UX designers, working alongside the Tech Lead.',
        'I evaluate new requests, set priorities and track features through release and deployment. I also support teams using the existing product.',
      ],
    },
    stack: ['Go', 'C#/.NET', 'TypeScript', 'Vue.js', 'Kubernetes'],
  },
  {
    id: 'ubisoft-tools',
    company: 'Ubisoft',
    role: {
      en: 'Tools Programmer — Rainbow Six Siege',
      fr: 'Programmeur outils — Rainbow Six Siege',
    },
    period: { en: 'Jun 2022 – Apr 2026', fr: 'Juin 2022 – avril 2026' },
    logo: '/images/logos/ubisoft.png',
    description: {
      fr: 'J’ai développé les outils qui permettent aux équipes de production de configurer les données de monétisation et de les déployer dans les services cloud du jeu.',
      en: 'I built the tools that production teams use to configure monetization data and deploy it to the game’s cloud services.',
    },
    highlights: {
      fr: [
        'J’ai travaillé sur la synchronisation des inventaires, les corrections de données et les migrations d’accès.',
        'J’ai pris en charge des incidents de production, des migrations de bases de données et des tests de bout en bout.',
        'J’ai accompagné des développeurs juniors et des stagiaires, animé des présentations techniques et rédigé la documentation.',
      ],
      en: [
        'I worked on inventory synchronization, data corrections and access migrations.',
        'I handled production incidents, database migrations and end-to-end tests.',
        'I mentored junior developers and interns, gave technical presentations and wrote documentation.',
      ],
    },
    stack: [
      'Go',
      'C#/.NET',
      'TypeScript',
      'Node.js',
      'Python',
      'Vue.js',
      'Cypress',
      'Docker',
      'Kubernetes',
      'ArgoCD',
      'GitLab CI',
      'Prometheus',
      'Elasticsearch',
    ],
  },
  {
    id: 'aspentech',
    company: 'Aspen Technology',
    role: {
      en: 'Fullstack Software Developer',
      fr: 'Développeur Logiciel Fullstack',
    },
    period: { en: 'Feb 2021 – Jun 2022', fr: 'Févr. 2021 – juin 2022' },
    logo: '/images/logos/aspentech.jpg',
    description: {
      fr: 'Développement de services .NET et d’applications web Vue.js pour des logiciels d’entreprise.',
      en: 'Development of .NET services and Vue.js web applications for enterprise software.',
    },
    highlights: {
      fr: [
        'J’ai contribué à la conteneurisation avec Docker et à la mise en place des pipelines CI/CD.',
        'J’ai reçu plusieurs prix d’équipe dès la première année pour la qualité du code et la collaboration entre équipes.',
      ],
      en: [
        'I contributed to Docker containerization and CI/CD pipelines.',
        'I received several team awards in my first year for code quality and collaboration across teams.',
      ],
    },
    stack: ['.NET', 'Vue.js', 'Docker', 'CI/CD', 'Node.js'],
  },
  {
    id: 'polytechnique',
    company: 'Polytechnique Montréal',
    role: {
      en: 'Research Engineer — XR & Autonomous Systems',
      fr: 'Ingénieur de Recherche — XR & Systèmes Autonomes',
    },
    period: { en: 'Sep 2018 – Dec 2020', fr: 'Sept. 2018 – déc. 2020' },
    logo: '/images/logos/polytechnique.png',
    description: {
      fr: 'Recherche sur les interfaces en réalité augmentée pour la supervision de systèmes autonomes.',
      en: 'Research into augmented reality interfaces for supervising autonomous systems.',
    },
    highlights: {
      fr: [
        'J’ai développé une application mains libres permettant d’interagir avec des informations affichées dans l’espace.',
        'J’ai intégré des données de capteurs en temps réel aux vues de l’application.',
        'J’ai évalué l’interface par des expériences comparatives avec une interface de bureau.',
      ],
      en: [
        'I developed a hands-free application for interacting with information displayed in a spatial interface.',
        'I integrated real-time sensor data into the application’s views.',
        'I evaluated the interface through comparative experiments against desktop controls.',
      ],
    },
    stack: ['Unreal Engine', 'C++', 'AR / XR', 'Python'],
  },
]
