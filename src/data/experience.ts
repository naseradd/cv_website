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
      fr: 'Promotion en mai 2026 après près de quatre ans comme programmeur outils.',
      en: 'Promoted in May 2026 after nearly four years as a tools programmer.',
    },
    highlights: {
      fr: [
        'Avec les développeurs, les designers UX et le responsable technique, je définis les priorités des outils de monétisation de Rainbow Six Siege.',
        'Je coordonne les mises en production avec les équipes du client de jeu et des services en ligne, puis j’accompagne les équipes qui utilisent nos outils.',
      ],
      en: [
        'I set priorities for Rainbow Six Siege’s monetization tools with the developers, UX designers and tech lead.',
        'I coordinate releases with the game client and online services teams, then support the teams that use our tools.',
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
      fr: 'Ubisoft a salué mon travail à deux reprises : pour la gestion d’un incident et pour la collaboration entre équipes.',
      en: 'Ubisoft recognized my work twice: for incident response and for cross-team collaboration.',
    },
    highlights: {
      fr: [
        'Août 2025 · Ubisoft a reconnu la qualité de mon travail de développement et ma collaboration avec plusieurs équipes sur des projets menés en parallèle.',
        'J’ai développé les outils de configuration de la monétisation et les traitements de synchronisation des inventaires pour plus de 100 millions de comptes.',
        'Avec ces outils, les équipes passaient des tests à la production en moins de 20 minutes.',
        'J’ai accompagné au moins trois développeurs juniors et stagiaires et animé des présentations techniques.',
      ],
      en: [
        'August 2025 · Ubisoft recognized the quality of my development work and my collaboration with several teams on concurrent projects.',
        'I built monetization tools and scaled inventory synchronization to support over 100 million player accounts.',
        'The tools let teams move changes from testing to production in under 20 minutes.',
        'I mentored at least three junior developers and interns and gave technical talks.',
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
      en: 'Full-Stack Software Developer',
      fr: 'Développeur logiciel full-stack',
    },
    period: { en: 'Feb 2021 – Jun 2022', fr: 'Févr. 2021 – juin 2022' },
    logo: '/images/logos/aspentech.jpg',
    description: {
      fr: 'Plusieurs prix d’équipe dès ma première année pour la qualité du code et la collaboration entre équipes.',
      en: 'Multiple team awards in my first year for code quality and cross-team collaboration.',
    },
    highlights: {
      fr: [
        'J’ai développé de nouvelles fonctionnalités et corrigé des anomalies dans les services .NET et les applications web Vue.js de plusieurs produits.',
        'J’ai contribué à automatiser les déploiements avec Docker et des pipelines CI/CD.',
      ],
      en: [
        'I shipped features and fixed bugs in .NET services and Vue.js web applications across several products.',
        'I helped automate deployments with Docker and CI/CD pipelines.',
      ],
    },
    stack: ['.NET', 'Vue.js', 'Docker', 'CI/CD', 'Node.js'],
  },
  {
    id: 'polytechnique',
    company: 'Polytechnique Montréal',
    role: {
      en: 'Research Engineer — XR & Autonomous Systems',
      fr: 'Ingénieur de recherche — XR et systèmes autonomes',
    },
    period: { en: 'Sep 2018 – Dec 2020', fr: 'Sept. 2018 – déc. 2020' },
    logo: '/images/logos/polytechnique.png',
    description: {
      fr: 'Bourse de performance de Humanitas Solutions pour mes recherches sur le pilotage de drones en réalité augmentée.',
      en: 'Performance scholarship from Humanitas Solutions for my research on controlling drones with augmented reality.',
    },
    highlights: {
      fr: [
        'Avec Humanitas Solutions et le Service de sécurité incendie de Montréal, j’ai conçu une interface mains libres qui permet à une seule personne de superviser plusieurs drones.',
        'Sur HoloLens et Magic Leap, l’interface affichait les données des capteurs en temps réel. Je l’ai comparée à un poste de contrôle sur ordinateur lors d’une mission simulée.',
        'Je suis le premier auteur de la prépublication déposée sur arXiv avec Benoît Ozell en 2021. Tech Xplore a présenté nos travaux en avril 2021.',
      ],
      en: [
        'Working with Humanitas Solutions and the Montréal fire department, I built a hands-free interface that lets one operator supervise multiple drones.',
        'The interface displayed live sensor data on HoloLens and Magic Leap. I compared it with desktop controls in a simulated emergency.',
        'I was the first author of a 2021 arXiv preprint with Benoît Ozell. Tech Xplore covered our research that April.',
      ],
    },
    stack: ['Unreal Engine', 'C++', 'AR / XR', 'Python'],
  },
]
