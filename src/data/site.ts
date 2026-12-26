import { personal } from './personal'

const [montreal, grenoble] = personal.education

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
    heroRole: 'Team Lead, Software Tooling',
    heroSubtitle: 'Web applications, business tools and distributed systems',
    heroBio:
      'At Ubisoft Montréal, I lead the team behind Rainbow Six Siege’s internal monetization tools and own their roadmap.',
    cta: 'Let’s talk about your project',
    teamIntro: 'I work with 8 developers, 2 UX designers and a tech lead on the game’s monetization tools.',
    profilePaths: [
      { id: 'experience', label: 'Ubisoft · Aspen Technology', title: 'Work history' },
      { id: 'about', label: 'Montréal · Grenoble', title: 'Education and research' },
      { id: 'projects', label: 'Software · Games · Augmented reality', title: 'View my projects' },
    ],
    linkedinPrompt: 'Want to know more about my background?',
    linkedinProfileCta: 'View my LinkedIn profile',
    proof: [
      ['Current role', 'Ubisoft · Rainbow Six Siege'],
      ['Main languages', 'TypeScript · Go · C#'],
      ['Working languages', 'French · English'],
    ],
    aiTitle: 'How I work with AI agents',
    aiIntro: 'For this site, I asked agents to look at the same homepage from two perspectives. Can a business owner find my services? Can a recruiter find my engineering experience?',
    aiMethod: 'I use Codex and Claude Code to bring design, development and testing into the same project. One agent proposes a solution and another challenges it. I choose the approach, review the code and test the result.',
    aiExamples: {
      mobile: ['iOS and Android', 'Keep two phones in sync so players can join the same game and see each other’s scores.'],
      budget: ['Personal finance', 'In my Mac app, an agent categorizes transactions and flags unusual expenses for me to review.'],
      design: ['Custom websites', 'I compare different layouts using the same content, then refine the typography, illustrations and motion.'],
      widgets: ['Cross-device widgets', 'Show a single figure on a watch, a trend on a phone and a full overview on a computer or TV.'],
    },
    projectsLabel: '02',
    projectsTitle: 'Selected projects',
    challenge: 'Purpose',
    contribution: 'My work',
    result: 'Outcome',
    status: 'Current status',
    projects: [
      {
        id: 'live-tooling',
        category: 'PROFESSIONAL · UBISOFT',
        name: 'Rainbow Six Siege',
        subtitle: 'Monetization tooling',
        challenge:
          'Configure and deploy monetization data across the game’s cloud services.',
        contribution:
          'I built tools for production teams to configure, validate and deploy in-game offers.',
        result: 'Less than 20 minutes from testing to production.',
        tags: ['Go', 'C#', 'TypeScript', 'Vue.js'],
        visual: 'siege',
      },
      {
        id: 'finance',
        category: 'PERSONAL PRODUCT',
        name: 'Personal finance',
        subtitle: 'macOS app with an AI agent',
        challenge: 'Review spending across multiple statements without checking each transaction by hand.',
        contribution:
          'I built the statement import and budget views. An AI agent helps me categorize transactions stored locally in SQLite and flag unusual spending.',
        result: 'I review the flagged transactions and decide how to adjust my budget.',
        tags: ['macOS', 'SQLite', 'Agentic AI'],
        visual: 'finance',
      },
      {
        id: 'multiplayer',
        category: 'PERSONAL PRODUCT · IN DEVELOPMENT',
        name: 'Photo Dash',
        subtitle: 'Multiplayer photo and video game for iPhone and Mac',
        challenge:
          'Play a photo and video game together on iPhone, with a Mac as the display.',
        contribution:
          'I connected the devices over a local network and synchronized each round so everyone sees the same photo or video at the same time.',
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
          'Let one operator control several drones during a rescue mission.',
        contribution:
          'I built a hands-free interface that displays live flight data in an augmented reality headset.',
        result: 'Prototype evaluated against desktop controls.',
        tags: ['Unreal Engine', 'C++', 'AR / XR', 'Human–computer interaction'],
        visual: 'xr',
      },
    ],
    experienceLabel: '01',
    experienceTitle: 'Professional experience',
    current: 'Today',
    aboutLabel: '05',
    aboutTitle: 'About me',
    aboutText:
      'I live in Montréal and work in French and English. Before Ubisoft, I developed software at Aspen Technology and researched augmented reality at Polytechnique Montréal. I also develop personal finance applications and multiplayer games.',
    education: [
      {
        school: montreal.school,
        logo: montreal.logo,
        degree: 'M.Sc.A. · Computer & Software Engineering',
        detail: 'Augmented reality & autonomous systems',
        period: '2018 — 2020',
      },
      {
        school: grenoble.school,
        logo: grenoble.logo,
        degree: 'Engineering degree · Computer & Software Engineering',
        detail: 'Computing, networks & cybersecurity',
        period: '2013 — 2018',
      },
    ],
    cvTitle: 'My CV',
    cvOpen: 'View CV',
    cvDownload: 'Download',
    cvDialog: 'CV',
    cvDescription: 'Choose a language to view or download the PDF.',
    cvVersion: 'PDF · V4 · November 2026',
    backTop: 'Back to top',
  },
  fr: {
    skip: 'Aller au contenu',
    close: 'Fermer',
    availability: 'Disponible pour vos projets freelance',
    location: 'Montréal · À distance',
    heroRole: 'Chef d’équipe, outils logiciels',
    heroSubtitle: 'Applications web, outils métier et systèmes distribués',
    heroBio:
      'Chez Ubisoft Montréal, je dirige l’équipe qui développe les outils internes de monétisation de Rainbow Six Siege et j’en définis la feuille de route.',
    cta: 'Parlons de votre projet',
    teamIntro: 'Je travaille avec 8 développeurs, 2 designers UX et un responsable technique sur les outils de monétisation du jeu.',
    profilePaths: [
      { id: 'experience', label: 'Ubisoft · Aspen Technology', title: 'Postes occupés' },
      { id: 'about', label: 'Montréal · Grenoble', title: 'Formation et recherche' },
      { id: 'projects', label: 'Logiciels · Jeux · Réalité augmentée', title: 'Voir mes réalisations' },
    ],
    linkedinPrompt: 'Vous voulez en savoir plus sur mon expérience ?',
    linkedinProfileCta: 'Voir mon profil LinkedIn',
    proof: [
      ['Poste actuel', 'Ubisoft · Rainbow Six Siege'],
      ['Langages principaux', 'TypeScript · Go · C#'],
      ['Langues de travail', 'Français · Anglais'],
    ],
    aiTitle: 'Comment je travaille avec des agents IA',
    aiIntro: 'Pour ce site, j’ai demandé à mes agents de regarder la même page d’accueil sous deux angles. Un dirigeant trouve-t-il mes services ? Un recruteur voit-il mon parcours d’ingénieur ?',
    aiMethod: 'Avec Codex et Claude Code, je répartis la conception, le développement et les tests entre plusieurs agents. L’un propose une solution, un autre en cherche les limites. Je tranche, je relis le code et je teste le résultat.',
    aiExamples: {
      mobile: ['Applications iOS et Android', 'Synchroniser deux téléphones pour que les joueurs rejoignent la même partie et voient les scores de chacun.'],
      budget: ['Finances personnelles', 'Dans mon application Mac, un agent classe les transactions et me signale les dépenses inhabituelles à vérifier.'],
      design: ['Sites sur mesure', 'Je compare plusieurs mises en page avec le même contenu, puis j’affine la typographie, les illustrations et les animations.'],
      widgets: ['Widgets personnalisés', 'Afficher un chiffre sur une montre, son évolution sur mobile et une vue d’ensemble sur ordinateur ou téléviseur.'],
    },
    projectsLabel: '02',
    projectsTitle: 'Quelques projets',
    challenge: 'Besoin',
    contribution: 'Travail réalisé',
    result: 'Résultat',
    status: 'État actuel',
    projects: [
      {
        id: 'live-tooling',
        category: 'PROFESSIONNEL · UBISOFT',
        name: 'Rainbow Six Siege',
        subtitle: 'Outils de monétisation',
        challenge:
          'Garder les offres en jeu à jour sur plusieurs services cloud.',
        contribution:
          'J’ai développé les interfaces et les services qui permettent de configurer, de valider et de déployer les offres.',
        result: 'Moins de 20 minutes entre les tests et la mise en production.',
        tags: ['Go', 'C#', 'TypeScript', 'Vue.js'],
        visual: 'siege',
      },
      {
        id: 'finance',
        category: 'PRODUIT PERSONNEL',
        name: 'Gestion financière',
        subtitle: 'Application macOS avec un agent IA',
        challenge:
          'Suivre mes dépenses sur plusieurs relevés sans vérifier chaque ligne à la main.',
        contribution:
          'J’ai développé l’import des relevés et les vues de budget. Un agent IA m’aide à classer mes transactions stockées en local dans SQLite et à repérer les dépenses inhabituelles.',
        result: 'Je vérifie les transactions signalées et je décide comment ajuster mon budget.',
        tags: ['macOS', 'SQLite', 'IA agentique'],
        visual: 'finance',
      },
      {
        id: 'multiplayer',
        category: 'PRODUIT PERSONNEL · EN DÉVELOPPEMENT',
        name: 'Photo Dash',
        subtitle: 'Jeu multijoueur de photos et vidéos sur iPhone et Mac',
        challenge:
          'Jouer à plusieurs autour de photos et de vidéos, sur iPhone avec un écran Mac.',
        contribution:
          'J’ai relié les appareils en réseau local et synchronisé les manches pour que tout le monde voie la même photo ou vidéo au même moment.',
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
          'Permettre à une seule personne de piloter plusieurs drones pendant une intervention de secours.',
        contribution:
          'J’ai développé une interface mains libres qui affiche les données de vol dans un casque de réalité augmentée.',
        result:
          'Prototype évalué par comparaison avec une interface de bureau.',
        tags: ['Unreal Engine', 'C++', 'RA / XR', 'Interaction humain-machine'],
        visual: 'xr',
      },
    ],
    experienceLabel: '01',
    experienceTitle: 'Expérience professionnelle',
    current: 'Aujourd’hui',
    aboutLabel: '05',
    aboutTitle: 'À propos',
    aboutText:
      'Je vis à Montréal et travaille en français et en anglais. Avant Ubisoft, j’ai développé des logiciels chez Aspen Technology et mené des recherches en réalité augmentée à Polytechnique Montréal. Je développe aussi des applications personnelles de gestion financière et de jeu multijoueur.',
    education: [
      {
        school: montreal.school,
        logo: montreal.logo,
        degree: 'M.Sc.A. · Génie informatique et logiciel',
        detail: 'Réalité augmentée et systèmes autonomes',
        period: '2018 — 2020',
      },
      {
        school: grenoble.school,
        logo: grenoble.logo,
        degree: 'Diplôme d’ingénieur · Informatique et logiciel',
        detail: 'Informatique, réseaux et cybersécurité',
        period: '2013 — 2018',
      },
    ],
    cvTitle: 'Mon CV',
    cvOpen: 'Consulter le CV',
    cvDownload: 'Télécharger',
    cvDialog: 'CV / Résumé',
    cvDescription:
      'Choisissez une langue pour consulter ou télécharger le PDF.',
    cvVersion: 'PDF · V4 · novembre 2026',
    backTop: 'Retour en haut',
  },
} as const
