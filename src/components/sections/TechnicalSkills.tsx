'use client'

import { Fragment, useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { useLang, type Lang } from '@/lib/i18n'
import styles from './TechnicalSkills.module.css'

type Copy = Record<Lang, string>

interface Discipline {
  id: string
  title: Copy
  example: Copy
  details: [Copy, Copy | string][]
}

const disciplines: Discipline[] = [
  {
    id: 'skill-data',
    title: { fr: 'Backend et systèmes distribués', en: 'Backend and distributed systems' },
    example: {
      fr: 'J’ai développé des services qui synchronisent les inventaires des joueurs et des scripts qui corrigent les écarts.',
      en: 'I built services that keep player inventories in sync and scripts to correct discrepancies.',
    },
    details: [
      [{ fr: 'Côté serveur', en: 'Backend' }, 'Go, C#/.NET, Node.js, Python'],
      [{ fr: 'Architecture', en: 'Architecture' }, {
        fr: 'Systèmes distribués, microservices, API RESTful, architecture événementielle',
        en: 'Distributed systems, microservices, RESTful APIs, event-driven design',
      }],
      [{ fr: 'Données', en: 'Data' }, {
        fr: 'SQL, pipelines de données, migrations de bases de données',
        en: 'SQL, data pipelines, database migrations',
      }],
    ],
  },
  {
    id: 'skill-web',
    title: { fr: 'Architecture frontend', en: 'Frontend architecture' },
    example: {
      fr: 'J’ai créé une application web où plusieurs équipes préparent ensemble le contenu d’un jeu en ligne.',
      en: 'I built a web application that lets several teams prepare content for an online game in one place.',
    },
    details: [
      [{ fr: 'Langages', en: 'Languages' }, 'TypeScript, JavaScript, HTML/CSS'],
      [{ fr: 'Interface', en: 'Interface' }, 'Vue.js, microfrontends'],
      [{ fr: 'Tests', en: 'Testing' }, {
        fr: 'Tests unitaires et d’intégration, tests de bout en bout avec Cypress (E2E)',
        en: 'Unit and integration tests, end-to-end tests with Cypress (E2E)',
      }],
    ],
  },
  {
    id: 'skill-operations',
    title: { fr: 'DevOps et fiabilité', en: 'DevOps and reliability engineering' },
    example: {
      fr: 'J’automatise les déploiements. Si une mise à jour pose problème, j’en cherche la cause et je coordonne le retour à la normale.',
      en: 'I automate deployments. When an update causes a problem, I trace the cause and coordinate recovery.',
    },
    details: [
      [{ fr: 'Déploiement', en: 'Deployment' }, 'Docker, Kubernetes, ArgoCD, GitLab CI (CI/CD)'],
      [{ fr: 'Supervision', en: 'Monitoring' }, 'Prometheus, Elasticsearch, Kibana'],
      [{ fr: 'Rétablissement', en: 'Recovery' }, {
        fr: 'Gestion d’incidents, retours en arrière, scripts de correction en Bash et Python',
        en: 'Incident response, rollbacks, automated fixes with Bash and Python',
      }],
    ],
  },
  {
    id: 'skill-xr',
    title: { fr: 'XR et systèmes temps réel', en: 'XR and real-time systems' },
    example: {
      fr: 'J’ai conçu une interface mains libres pour qu’une personne puisse piloter plusieurs drones et lire les mesures des capteurs dans son casque.',
      en: 'I built a hands-free interface that lets one person control a fleet of drones and see live sensor readings in a headset.',
    },
    details: [
      [{ fr: 'Moteur de jeu', en: 'Game engine' }, 'Unreal Engine 4, C++'],
      [{ fr: 'XR', en: 'XR' }, {
        fr: 'Réalité augmentée et virtuelle (RA/RV), Microsoft HoloLens, Magic Leap',
        en: 'Augmented and virtual reality (AR/VR), Microsoft HoloLens, Magic Leap',
      }],
      [{ fr: 'Recherche', en: 'Research' }, {
        fr: 'Systèmes temps réel, affichage 3D, essais comparatifs avec des commandes sur ordinateur',
        en: 'Real-time systems, 3D overlays, comparisons with desktop controls',
      }],
    ],
  },
  {
    id: 'skill-ai',
    title: { fr: 'IA et intégration de modèles', en: 'AI and model integration' },
    example: {
      fr: 'Je connecte les agents aux outils du projet avec MCP et je définis les fichiers que chacun peut modifier.',
      en: 'I connect agents to project tools through MCP and specify which files each agent can change.',
    },
    details: [
      [{ fr: 'Assistants', en: 'Assistants' }, 'Codex, Claude Code, GitHub Copilot, Cursor'],
      [{ fr: 'Méthodes', en: 'Methods' }, {
        fr: 'Développement assisté par LLM, conception de prompts (prompt engineering)',
        en: 'LLM-assisted development, prompt engineering',
      }],
      [{ fr: 'Intégration', en: 'Integration' }, { fr: 'API OpenAI, MCP', en: 'OpenAI API, MCP' }],
    ],
  },
  {
    id: 'skill-team',
    title: { fr: 'Gestion d’équipe technique', en: 'Engineering management' },
    example: {
      fr: 'Je fixe les priorités avec les développeurs et les designers UX, puis je suis chaque fonctionnalité jusqu’à sa mise en ligne. J’accompagne aussi les développeurs juniors.',
      en: 'I set priorities with developers and UX designers and follow each feature through to release. I also mentor junior developers.',
    },
    details: [
      [{ fr: 'Organisation', en: 'Planning' }, {
        fr: 'Agile/Scrum, feuille de route, coordination entre équipes',
        en: 'Agile/Scrum, roadmap planning, cross-team coordination',
      }],
      [{ fr: 'Ingénierie', en: 'Engineering' }, {
        fr: 'Conception de systèmes, revue de code', en: 'System design, code review',
      }],
      [{ fr: 'Transmission', en: 'Knowledge sharing' }, {
        fr: 'Mentorat, documentation technique, présentations techniques',
        en: 'Mentoring, technical documentation, tech talks',
      }],
    ],
  },
]

export function TechnicalSkills() {
  const { lang } = useLang()
  const [compact, setCompact] = useState<boolean | null>(null)
  const [showAll, setShowAll] = useState(false)
  const [current, setCurrent] = useState(disciplines[0].id)
  const [collapsed, setCollapsed] = useState(false)
  const browse = compact !== null && !showAll

  useEffect(() => {
    const media = window.matchMedia('(max-width: 50rem)')
    function updateLayout() {
      setCompact(media.matches)
      setCollapsed(false)
    }
    updateLayout()
    media.addEventListener('change', updateLayout)
    return () => media.removeEventListener('change', updateLayout)
  }, [])

  function select(id: string, button: HTMLButtonElement) {
    if (id === current && !collapsed) {
      if (compact) setCollapsed(true)
      return
    }
    if (!compact) {
      setCurrent(id)
      return
    }
    // Measure after the previous panel has closed and the new one is in place.
    flushSync(() => {
      setCurrent(id)
      setCollapsed(false)
    })
    const panel = document.getElementById(id)!
    if (button.getBoundingClientRect().top < 0 || panel.getBoundingClientRect().bottom > window.innerHeight) {
      button.scrollIntoView({ block: 'start' })
    }
  }

  return (
    <section id="expertise" className="profile-section">
      <div className={styles.header}>
        <h2>{lang === 'fr' ? 'Compétences techniques' : 'Technical skills'}</h2>
        {compact !== null && (
          <label className={styles.toggle}>
            <input
              type="checkbox"
              aria-controls="skills"
              checked={showAll}
              onChange={event => setShowAll(event.target.checked)}
            />
            {lang === 'fr' ? 'Tout afficher' : 'Show all skills'}
          </label>
        )}
      </div>
      <div id="skills" className={styles.skills} data-browse={browse}>
        {disciplines.map(({ id, title, example, details }) => {
          const expanded = !browse || (id === current && !collapsed)
          return (
            <Fragment key={id}>
              <h3>
                {browse ? (
                  <button
                    type="button"
                    aria-controls={id}
                    aria-expanded={expanded}
                    aria-disabled={!compact && expanded}
                    onClick={event => select(id, event.currentTarget)}
                  >
                    {title[lang]}
                  </button>
                ) : title[lang]}
              </h3>
              <div className={styles.example} id={id} hidden={!expanded}>
                <p>{example[lang]}</p>
                <dl>
                  {details.map(([label, value]) => (
                    <div key={label.en}>
                      <dt>{label[lang]}</dt>
                      <dd>{typeof value === 'string' ? value : value[lang]}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Fragment>
          )
        })}
      </div>
    </section>
  )
}
