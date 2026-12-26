'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { ArrowUpRight, Award, ChevronDown, Eye, Maximize2, PanelsTopLeft, Smartphone, TrendingUp, Wallet, Watch, X } from 'lucide-react'
import { useLang } from '@/lib/i18n'
import { site } from '@/data/site'
import { experiences } from '@/data/experience'
import { ResumeLinks } from '@/components/ui/Resume'
import { paperTitle, researchLinks } from '@/data/research'

const examples = [
  ['mobile', Smartphone],
  ['budget', Wallet],
  ['design', PanelsTopLeft],
  ['widgets', Watch],
] as const

export function AgenticAI() {
  const { lang } = useLang()
  const copy = site[lang]
  return (
    <section id="agentic-ai" className="profile-section profile-index" aria-labelledby="ai-heading">
      <div className="ai-intro">
        <h2 id="ai-heading">{copy.aiTitle}</h2>
        <p>{copy.aiIntro}</p>
        <p>{copy.aiMethod}</p>
      </div>
      <ul className="ai-examples">
        {examples.map(([key, Icon]) => {
          const [title, description] = copy.aiExamples[key]
          return (
            <li key={key}>
              <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

const gallery = {
  siege: {
    original: { src: '/images/projects/rainbow-six-siege-x.jpg', width: 1200, height: 627 },
    alt: {
      fr: 'Deux équipes encadrent le logo de Rainbow Six Siege X.',
      en: 'Two teams flank the Rainbow Six Siege X logo.',
    },
    fr: 'Visuel officiel © Ubisoft',
    en: 'Official artwork © Ubisoft',
  },
  finance: {
    original: { src: '/images/projects/budget.webp', width: 1440, height: 652 },
    cover: { src: '/images/projects/finance-categories.webp', width: 480, height: 480 },
    action: { fr: 'Voir les budgets par catégorie', en: 'View budgets by category' },
    alt: {
      fr: 'Les barres comparent les dépenses au plafond de chaque catégorie et signalent les dépassements en rouge.',
      en: 'Bars compare spending against each category limit and highlight overspending in red.',
    },
    fr: 'Suivi des budgets par catégorie · Données fictives',
    en: 'Budget by category · Sample data',
  },
  photos: {
    original: { src: '/images/projects/game.webp', width: 1280, height: 708 },
    cover: { src: '/images/projects/photo-dash-vote.webp', width: 480, height: 480 },
    action: { fr: 'Voir les scores de la manche', en: 'View round results' },
    alt: {
      fr: 'La photo d’un raton laveur est révélée à côté des scores des quatre joueurs.',
      en: 'A raccoon photo is revealed alongside the four players’ scores.',
    },
    fr: 'Fin de manche · Partie de démonstration',
    en: 'End of a round · Demo game',
  },
  xr: {
    original: { src: '/images/projects/xr.jpg', width: 633, height: 467 },
    cover: { src: '/images/projects/ar-rescue-model.webp', width: 480, height: 480 },
    action: { fr: 'Voir la capture du prototype', en: 'View prototype screenshot' },
    alt: {
      fr: 'Les commandes de vol entourent une boussole et les indicateurs des drones dans le casque.',
      en: 'Flight controls surround a compass and drone status indicators in the headset.',
    },
    fr: 'Prototype · Commandes de vol en réalité augmentée',
    en: 'Prototype · Augmented reality flight controls',
  },
}

function ProjectVisual({ kind }: { kind: keyof typeof gallery }) {
  const { lang } = useLang()
  const dialog = useRef<HTMLDialogElement>(null)
  const image = gallery[kind]
  const hasCover = 'cover' in image
  const preview = hasCover ? image.cover : image.original
  const label = hasCover ? image.action[lang] : image[lang]
  const PreviewIcon = hasCover ? Eye : Maximize2
  return (
    <>
      <a
        className="project-preview"
        href={image.original.src}
        title={hasCover ? label : undefined}
        aria-label={hasCover ? label : `${lang === 'fr' ? 'Agrandir' : 'Enlarge'} : ${label}`}
        aria-haspopup="dialog"
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
          event.preventDefault()
          dialog.current?.showModal()
        }}
      >
        <Image className="project-art" {...preview} alt="" />
        <PreviewIcon size={16} aria-hidden="true" />
      </a>
      <dialog
        ref={dialog}
        className="project-dialog"
        style={{ width: `min(94vw, 1440px, ${74 * image.original.width / image.original.height}dvh)` }}
        aria-label={image[lang]}
        onClick={event => {
          if (event.target === event.currentTarget) dialog.current?.close()
        }}
      >
        <form method="dialog">
          <span>{image[lang]}</span>
          <button className="icon-button" aria-label={site[lang].close}><X size={20} /></button>
        </form>
        <Image {...image.original} alt={image.alt[lang]} loading="eager" />
      </dialog>
    </>
  )
}

export function SelectedWork() {
  const { lang } = useLang()
  const copy = site[lang]
  return (
    <section id="projects" className="profile-section">
      <h2>{copy.projectsTitle}</h2>
      {copy.projects.map((project) => (
        <article id={'project-' + project.id} key={project.id} className="project-card">
          <ProjectVisual kind={project.visual} />
          <div className="project-body">
            <div className="project-heading">
              <div>
                <h3>{project.name}</h3>
                <p className="project-category">{project.category}</p>
                <p className="project-subtitle">{project.subtitle}</p>
              </div>
              {project.id === 'multiplayer' && (
                <a
                  className="text-link"
                  href={lang === 'fr' ? 'https://photodash.ca/fr/' : 'https://photodash.ca/'}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  photodash.ca <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
            </div>
            <details>
              <summary>
                {lang === 'fr' ? 'Détails' : 'Details'}
                <span className="sr-only"> : {project.name}</span>
                <ChevronDown size={18} aria-hidden="true" />
              </summary>
              <dl>
                <div>
                  <dt>{copy.challenge}</dt>
                  <dd>{project.challenge}</dd>
                </div>
                <div>
                  <dt>{copy.contribution}</dt>
                  <dd>{project.contribution}</dd>
                </div>
                <div>
                  <dt>{project.id === 'multiplayer' ? copy.status : copy.result}</dt>
                  <dd>{project.result}</dd>
                </div>
              </dl>
              <p className="project-tags">{project.tags.join(' · ')}</p>
            </details>
          </div>
        </article>
      ))}
    </section>
  )
}

// The CV data is already ordered from the most recent role to the oldest.
const employers = new Map<string, typeof experiences>()
for (const role of experiences) {
  const roles = employers.get(role.company)
  if (roles) roles.push(role)
  else employers.set(role.company, [role])
}

function SiegeIncident() {
  const { lang } = useLang()
  const fr = lang === 'fr'
  return (
    <section className="siege-incident" id="siege-incident" aria-labelledby="incident-title">
      <Award size={35} strokeWidth={1.5} aria-hidden="true" />
      <div>
        <p className="incident-label">{fr ? 'Distinction Ubisoft · Mars 2026' : 'Ubisoft recognition · March 2026'}</p>
        <h4 id="incident-title">{fr ? 'Gestion de crise sur Rainbow Six Siege' : 'Crisis response on Rainbow Six Siege'}</h4>
        {fr ? (
          <p>J’ai dirigé la restauration des données de plus de <strong>750 000 comptes</strong> après une cyberattaque sur Rainbow Six Siege. J’ai annulé environ <strong>150 millions de transactions</strong>.</p>
        ) : (
          <p>I led the recovery of data for over <strong>750,000 accounts</strong> after a cyberattack on Rainbow Six Siege. I rolled back about <strong>150 million transactions</strong>.</p>
        )}
        <p className="incident-credit">{fr
          ? 'Le PDG d’Ubisoft m’a remercié pour cette intervention.'
          : 'Ubisoft’s CEO thanked me for my contribution.'}</p>
      </div>
    </section>
  )
}

export function Career() {
  const { lang } = useLang()
  const copy = site[lang]
  return (
    <section id="experience" className="profile-section profile-index">
      <h2>{copy.experienceTitle}</h2>
      <div className="career-list">
        {Array.from(employers, ([company, roles]) => (
          <article className="career-company" key={company} aria-labelledby={`company-${roles[0].id}`}>
            <div className="company-heading">
              <Image src={roles[0].logo} width={80} height={52} alt="" />
              <h3 id={`company-${roles[0].id}`}>{company}</h3>
            </div>
            {company === 'Ubisoft' && <SiegeIncident />}
            <ol>
              {roles.map((role) => (
                <li key={role.id}>
                  <details className="career-item" open={role.current}>
                    <summary>
                      <strong>{role.role[lang]}</strong>
                      <span className="profile-date">{role.period[lang]}</span>
                      <span className="career-highlight">
                        {role.current ? <TrendingUp aria-hidden="true" /> : <Award aria-hidden="true" />}
                        {role.description[lang]}
                      </span>
                      <ChevronDown className="career-chevron" size={22} aria-hidden="true" />
                    </summary>
                    <div className="career-content">
                      <ul>
                        {role.highlights[lang].map((highlight) => (
                          <li key={highlight}>{highlight}</li>
                        ))}
                      </ul>
                      <p className="project-tags">{role.stack.join(' · ')}</p>
                    </div>
                  </details>
                </li>
              ))}
            </ol>
          </article>
        ))}
      </div>
    </section>
  )
}

export function AboutAndEducation() {
  const { lang, t } = useLang()
  const copy = site[lang]
  return (
    <section id="about" className="profile-section profile-index">
      <h2>{lang === 'fr' ? 'Formation et recherche' : 'Education and research'}</h2>
      <div className="education-list">
        {copy.education.map((education) => (
          <article key={education.school}>
            <span className="profile-date">{education.period}</span>
            <div>
              <h3>{education.school}</h3>
              <p>{education.degree}</p>
              <p className="education-detail">{education.detail}</p>
            </div>
          </article>
        ))}
        <article id="research">
          <span className="profile-date">2021</span>
          <div>
            <h3>{lang === 'fr' ? 'Prépublication' : 'Preprint'}</h3>
            <p lang="en">{paperTitle}</p>
            <p className="education-detail">{t('pub.authors')}</p>
            <div className="research-links">
              <a className="text-link" href={researchLinks.arxiv} target="_blank" rel="noopener noreferrer">
                {t('pub.read')} <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a className="text-link" href={researchLinks.techxplore} target="_blank" rel="noopener noreferrer">
                {lang === 'fr' ? 'Article de Tech Xplore' : 'Tech Xplore coverage'}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}

export function OfflineResumeLinks() {
  const { lang } = useLang()
  return (
    <noscript>
      <div className="cv-section">
        <h2>{site[lang].cvTitle}</h2>
        <ResumeLinks placement="contact" />
      </div>
    </noscript>
  )
}
