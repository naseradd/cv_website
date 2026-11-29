export const resumes = [
  {
    lang: 'fr',
    label: 'Français',
    href: '/cv/dany-naser-addin-fr.pdf',
  },
  {
    lang: 'en',
    label: 'English',
    href: '/cv/dany-naser-addin-en.pdf',
  },
] as const

export const site = {
  en: {
    skip: 'Skip to content',
    close: 'Close',
    availability: 'Open to freelance projects',
    location: 'Montréal · Working remotely',
    heroRole: 'Engineering Team Lead',
    heroSubtitle: 'Web applications, business tools and distributed systems',
    heroBio:
      'At Ubisoft Montréal, I lead the team behind Rainbow Six Siege’s internal monetization tools and own their roadmap.',
    cta: 'Let’s talk about your project',
    workCta: 'View my projects',
    linkedinPrompt: 'Want to know more about my background?',
    linkedinProfileCta: 'View my LinkedIn profile',
    proof: [
      ['Current role', 'Ubisoft · Rainbow Six Siege'],
      ['Main languages', 'TypeScript · Go · C#'],
      ['Working languages', 'French · English'],
    ],
    expertiseLabel: '01',
    expertiseTitle: 'Software development & consulting',
    services: [
      {
        title: 'Applications & business tools',
        text: 'I develop web applications and internal tools for managing data and team tasks. I work mainly with TypeScript, Go and C#.',
        tags: ['Web applications', 'Internal tools'],
      },
      {
        title: 'Architecture & operations',
        text: 'I design services and the way they exchange data. My work also covers migrations, testing and diagnosing problems in production.',
        tags: ['Microservices', 'Data', 'Deployment'],
      },
      {
        title: 'AI integration',
        text: 'I build skills and MCP integrations to connect agents to a project’s tools. I define the tasks they handle and how their work will be checked.',
        tags: ['Skills', 'MCP', 'Agents'],
      },
    ],
    aiLabel: '02',
    aiTitle: 'How I use AI',
    aiIntro:
      'I use ChatGPT, Codex and Claude Code to develop applications, write documentation and organize work. I regularly try new models and share what I learn at work.',
    aiPillars: [
      {
        title: 'Skills and MCP integrations',
        text: 'I write reusable instructions for recurring tasks. MCP integrations give agents access to the tools and data they need for a project.',
      },
      {
        title: 'Development with agents',
        text: 'I break work into bounded tasks and provide the relevant context and files. I review changes and test their behavior before integrating them.',
      },
      {
        title: 'Documentation and team planning',
        text: 'I also use AI to write documentation after presentations and prepare sprint follow-ups. I share these methods with my colleagues.',
      },
    ],
    workflowLabel: 'FOR A DEVELOPMENT TASK',
    workflowSteps: ['Frame', 'Plan', 'Build', 'Verify', 'Document'],
    workflowDescriptions: [
      'I provide the requirements, constraints and relevant files so the agent can understand the project.',
      'I define the tasks, files to change and acceptance criteria before starting development.',
      'I assign bounded tasks to agents and follow their changes.',
      'I review the proposed code and run the necessary tests before integrating it.',
      'I record technical decisions and instructions for future work on the project.',
    ],
    projectsLabel: '03',
    projectsTitle: 'Selected projects',
    challenge: 'Purpose',
    contribution: 'My work',
    result: 'Status',
    projects: [
      {
        id: 'live-tooling',
        category: 'PROFESSIONAL · UBISOFT',
        name: 'Rainbow Six Siege',
        subtitle: 'Monetization tooling',
        challenge:
          'Configure and deploy monetization data across the game’s cloud services.',
        contribution:
          'Development of internal interfaces and services, data synchronization and technical coordination.',
        result: 'Used in production.',
        tags: ['Go', 'C#', 'TypeScript', 'Vue.js'],
        visual: 'pipeline',
      },
      {
        id: 'finance',
        category: 'PERSONAL PRODUCT',
        name: 'Personal finance',
        subtitle: 'Desktop application',
        challenge: 'Track transactions and budgets in a desktop application.',
        contribution:
          'I built the imports, spending categories and budget views. I use an AI assistant to explore the transactions stored locally in SQLite and review unusual spending.',
        result: 'In personal use.',
        tags: ['macOS', 'SQLite', 'Local storage'],
        visual: 'finance',
      },
      {
        id: 'multiplayer',
        category: 'PERSONAL PRODUCT · IN DEVELOPMENT',
        name: 'Multiplayer game',
        subtitle: 'Photos, videos and local networking',
        challenge:
          'Play a photo and video game together on iPhone, with a Mac as the display.',
        contribution:
          'I built local networking, session synchronization and media playback. A separate MCP integration lets my assistant read and update tasks on the game’s release board.',
        result:
          'I’m testing synchronization and media playback as I prepare the game for the App Store.',
        tags: ['iOS', 'macOS', 'Real-time', 'Native media'],
        visual: 'photos',
      },
      {
        id: 'xr',
        category: 'APPLIED RESEARCH',
        name: 'Augmented reality interfaces',
        subtitle: 'Human–computer interaction research',
        challenge:
          'Supervise multiple systems through an augmented reality interface.',
        contribution:
          'Development of hands-free interactions and spatial views connected to real-time data.',
        result: 'Prototype evaluated against desktop controls.',
        tags: ['Unreal Engine', 'C++', 'AR / XR', 'Human–computer interaction'],
        visual: 'xr',
      },
    ],
    experienceLabel: '04',
    experienceTitle: 'Professional experience',
    current: 'Today',
    aboutLabel: '05',
    aboutTitle: 'About me',
    aboutText:
      'I live in Montréal and work in French and English. Before Ubisoft, I developed software at Aspen Technology and researched augmented reality at Polytechnique Montréal. I also develop personal finance applications and multiplayer games.',
    education: [
      {
        school: 'Polytechnique Montréal',
        degree: 'M.Sc.A. · Computer & Software Engineering',
        detail: 'Augmented reality & autonomous systems',
        period: '2018 — 2020',
      },
      {
        school: 'Polytechnique Grenoble',
        degree: 'Engineering degree · Computer & Software Engineering',
        detail: 'Computing, networks & cybersecurity',
        period: '2013 — 2018',
      },
    ],
    contactLabel: 'FREELANCE ENGINEERING',
    contactTitle: 'Let’s move your\nproject forward.',
    contactText:
      'An idea to develop, a technical roadblock or a team that needs support? I can help with a focused task or work alongside you throughout the project.',
    contactServicesLabel: 'Where I can help',
    contactServices: [
      ['Build an application', 'Web, mobile, business tools and APIs.'],
      ['Solve a technical problem', 'Architecture, data, integrations and production issues.'],
      ['Automate everyday work', 'AI agents, connected tools and team workflows.'],
    ],
    contactInvitation: 'Tell me what you’re working on — even if the brief isn’t ready yet.',
    emailCta: 'Let’s discuss your project',
    linkedinCta: 'Connect on LinkedIn',
    cvTitle: 'My résumé',
    cvText: 'Available in French and English.',
    cvOpen: 'View résumé',
    cvDownload: 'Download',
    cvDialog: 'Résumé / CV',
    cvDescription: 'Choose a language to view or download the PDF.',
    cvVersion: 'PDF · V4 · November 2026',
    backTop: 'Back to top',
  },
  fr: {
    skip: 'Aller au contenu',
    close: 'Fermer',
    availability: 'Disponible pour vos projets freelance',
    location: 'Montréal · À distance',
    heroRole: 'Engineering Team Lead',
    heroSubtitle: 'Applications web, outils métier et systèmes distribués',
    heroBio:
      'Chez Ubisoft Montréal, je dirige l’équipe qui développe les outils internes de monétisation de Rainbow Six Siege et j’en définis la feuille de route.',
    cta: 'Parlons de votre projet',
    workCta: 'Voir mes réalisations',
    linkedinPrompt: 'Vous voulez en savoir plus sur mon parcours ?',
    linkedinProfileCta: 'Voir mon profil LinkedIn',
    proof: [
      ['Poste actuel', 'Ubisoft · Rainbow Six Siege'],
      ['Langages principaux', 'TypeScript · Go · C#'],
      ['Langues de travail', 'Français · Anglais'],
    ],
    expertiseLabel: '01',
    expertiseTitle: 'Développement et conseil',
    services: [
      {
        title: 'Applications et outils métier',
        text: 'Je développe des applications web et des outils internes pour gérer des données et les tâches des équipes. Je travaille principalement en TypeScript, Go et C#.',
        tags: ['Applications web', 'Outils internes'],
      },
      {
        title: 'Architecture et exploitation',
        text: 'Je conçois des services et leurs échanges de données. Mon travail couvre aussi les migrations, les tests et le diagnostic des problèmes en production.',
        tags: ['Microservices', 'Données', 'Déploiement'],
      },
      {
        title: 'Intégration de l’IA',
        text: 'Je crée des skills et des intégrations MCP pour relier les agents aux outils d’un projet. Je définis les tâches à leur confier et la façon de vérifier leur travail.',
        tags: ['Skills', 'MCP', 'Agents'],
      },
    ],
    aiLabel: '02',
    aiTitle: 'Comment j’utilise l’IA',
    aiIntro:
      'J’utilise ChatGPT, Codex et Claude Code pour développer des applications, rédiger de la documentation et organiser le travail. Je teste régulièrement de nouveaux modèles et partage mes retours d’expérience en entreprise.',
    aiPillars: [
      {
        title: 'Skills et intégrations MCP',
        text: 'Je prépare des instructions réutilisables pour les tâches récurrentes. Les intégrations MCP donnent aux agents accès aux outils et aux données nécessaires au projet.',
      },
      {
        title: 'Développement avec des agents',
        text: 'Je répartis le travail en tâches délimitées, avec le contexte et les fichiers utiles. Je relis les modifications et teste leur comportement avant de les intégrer.',
      },
      {
        title: 'Documentation et suivi d’équipe',
        text: 'J’utilise aussi l’IA pour rédiger la documentation après une présentation et préparer le suivi des sprints. Je partage ces méthodes avec mes collègues.',
      },
    ],
    workflowLabel: 'SUR UNE TÂCHE DE DÉVELOPPEMENT',
    workflowSteps: [
      'Cadrer',
      'Planifier',
      'Développer',
      'Vérifier',
      'Documenter',
    ],
    workflowDescriptions: [
      'Je fournis le besoin, les contraintes et les fichiers utiles pour que l’agent comprenne le projet.',
      'Je définis les tâches, les fichiers à modifier et les critères de validation avant de lancer le développement.',
      'Je confie des tâches délimitées aux agents et suis leurs modifications.',
      'Je relis le code proposé et lance les tests nécessaires avant de l’intégrer.',
      'Je conserve les décisions techniques et les instructions utiles pour la suite du projet.',
    ],
    projectsLabel: '03',
    projectsTitle: 'Quelques projets',
    challenge: 'Besoin',
    contribution: 'Travail réalisé',
    result: 'État',
    projects: [
      {
        id: 'live-tooling',
        category: 'PROFESSIONNEL · UBISOFT',
        name: 'Rainbow Six Siege',
        subtitle: 'Monetization tooling',
        challenge:
          'Configurer et déployer les données de monétisation dans les services cloud du jeu.',
        contribution:
          'Développement des interfaces et services internes, synchronisation des données et coordination technique.',
        result: 'Utilisé en production.',
        tags: ['Go', 'C#', 'TypeScript', 'Vue.js'],
        visual: 'pipeline',
      },
      {
        id: 'finance',
        category: 'PRODUIT PERSONNEL',
        name: 'Gestion financière',
        subtitle: 'Application de bureau',
        challenge:
          'Suivre ses transactions et ses budgets dans une application de bureau.',
        contribution:
          'J’ai développé les imports, les catégories de dépenses et les vues de budget. J’utilise un assistant IA pour analyser les transactions stockées en local dans SQLite et examiner les dépenses inhabituelles.',
        result: 'Utilisé à titre personnel.',
        tags: ['macOS', 'SQLite', 'Stockage local'],
        visual: 'finance',
      },
      {
        id: 'multiplayer',
        category: 'PRODUIT PERSONNEL · EN DÉVELOPPEMENT',
        name: 'Jeu multijoueur',
        subtitle: 'Photos, vidéos et réseau local',
        challenge:
          'Jouer à plusieurs autour de photos et de vidéos, sur iPhone avec un écran Mac.',
        contribution:
          'J’ai développé le réseau local, la synchronisation des parties et la lecture des médias. Une intégration MCP distincte permet à mon assistant de consulter et de modifier les tâches du tableau de lancement du jeu.',
        result:
          'Je teste la synchronisation et la lecture des médias en préparant la sortie du jeu sur l’App Store.',
        tags: ['iOS', 'macOS', 'Temps réel', 'Médias natifs'],
        visual: 'photos',
      },
      {
        id: 'xr',
        category: 'RECHERCHE APPLIQUÉE',
        name: 'Interfaces en réalité augmentée',
        subtitle: 'Recherche en interaction humain-machine',
        challenge:
          'Superviser plusieurs systèmes depuis une interface en réalité augmentée.',
        contribution:
          'Développement d’interactions mains libres et de vues spatiales alimentées par des données temps réel.',
        result:
          'Prototype évalué par comparaison avec une interface de bureau.',
        tags: ['Unreal Engine', 'C++', 'RA / XR', 'Interaction humain-machine'],
        visual: 'xr',
      },
    ],
    experienceLabel: '04',
    experienceTitle: 'Expérience professionnelle',
    current: 'Aujourd’hui',
    aboutLabel: '05',
    aboutTitle: 'À propos',
    aboutText:
      'Je vis à Montréal et travaille en français et en anglais. Avant Ubisoft, j’ai développé des logiciels chez Aspen Technology et mené des recherches en réalité augmentée à Polytechnique Montréal. Je développe aussi des applications personnelles de gestion financière et de jeu multijoueur.',
    education: [
      {
        school: 'Polytechnique Montréal',
        degree: 'M.Sc.A. · Génie informatique et logiciel',
        detail: 'Réalité augmentée et systèmes autonomes',
        period: '2018 — 2020',
      },
      {
        school: 'Institut polytechnique de Grenoble — Esisar',
        degree: 'Diplôme d’ingénieur · Informatique et logiciel',
        detail: 'Informatique, réseaux et cybersécurité',
        period: '2013 — 2018',
      },
    ],
    contactLabel: 'INGÉNIEUR INDÉPENDANT',
    contactTitle: 'Faisons avancer\nvotre projet.',
    contactText:
      'Une idée à développer, un blocage technique ou une équipe à renforcer ? Je peux intervenir sur un besoin précis ou vous accompagner tout au long du projet.',
    contactServicesLabel: 'Je peux vous aider à',
    contactServices: [
      ['Créer une application', 'Web, mobile, outils métier et API.'],
      ['Résoudre un problème technique', 'Architecture, données, intégrations et incidents de production.'],
      ['Automatiser le travail quotidien', 'Agents IA, outils connectés et processus d’équipe.'],
    ],
    contactInvitation: 'Parlez-moi de votre besoin, même sans cahier des charges.',
    emailCta: 'Discutons de votre projet',
    linkedinCta: 'Échangeons sur LinkedIn',
    cvTitle: 'Mon CV',
    cvText: 'Disponible en français et en anglais.',
    cvOpen: 'Consulter le CV',
    cvDownload: 'Télécharger',
    cvDialog: 'CV / Résumé',
    cvDescription:
      'Choisissez une langue pour consulter ou télécharger le PDF.',
    cvVersion: 'PDF · V4 · novembre 2026',
    backTop: 'Retour en haut',
  },
} as const
