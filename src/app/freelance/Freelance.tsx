'use client'
import { useEffect } from 'react'
import Image from 'next/image'
import { ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight, Clock3, CodeXml, FileText, GraduationCap, Mail, PanelsTopLeft, Sparkles } from 'lucide-react'
import { siteHref, useLang } from '@/lib/i18n'
import { personal } from '@/data/personal'
import { site } from '@/data/site'
import { paperTitle, researchLinks } from '@/data/research'
import { freelanceCopy } from './copy'
import { QuoteForm } from './QuoteForm'

const serviceIcons = { engineering: PanelsTopLeft, tools: Clock3, ai: Sparkles, support: CodeXml }

function Greeting({ french }: { french: boolean }) {
  return (
    <svg
      className={`greeting ${french ? 'greeting-fr' : 'greeting-en'}`}
      viewBox="0 0 300 78"
      role="img"
      aria-label={french ? 'Bonjour' : 'Hello'}
      fill="none"
      stroke="currentColor"
      strokeWidth="5.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g className="greeting-letters">
        {french ? (
          <>
            <path pathLength="1" d="M26 57V13H42C58 13 58 34 42 34H26L43 34C61 34 61 57 43 57H26" />
            <ellipse pathLength="1" cx="84" cy="42" rx="14" ry="15" />
            <path pathLength="1" d="M112 57V27V40C112 23 137 22 137 39V57" />
            <path pathLength="1" d="M158 27V58Q158 70 149 69" />
            <circle cx="158" cy="16" r="3.6" fill="currentColor" stroke="none" />
            <ellipse pathLength="1" cx="188" cy="42" rx="14" ry="15" />
            <path pathLength="1" d="M257 57V27V42Q257 27 272 27" />
          </>
        ) : (
          <>
            <path pathLength="1" d="M75 13V57V35H110V13V57" />
            <path pathLength="1" d="M123 41H154C154 22 122 21 122 42C122 58 142 62 152 52" />
          </>
        )}
      </g>
      {/* The equals sign becomes the stems of the u or the two l's. */}
      <g transform={french ? 'translate(230 36)' : 'translate(173.5 35)'}>
        <g className="greeting-turn">
          <path className="greeting-stems" d={french ? 'M-12.5 -9V9M12.5 -9V9' : 'M-7.5 -22V22M7.5 -22V22'} />
          <path className="greeting-smile" d={french
            ? 'M-12.5 9C-12.5 15.6 -7 21 0 21C7 21 12.5 15.6 12.5 9'
            : 'M19.5 7C19.5 15.3 26.7 22 35.5 22C44.3 22 51.5 15.3 51.5 7'}
          />
          {!french && <path className="greeting-arc" pathLength="1" d="M19.5 7a16 15 0 0 1 32 0" />}
        </g>
      </g>
    </svg>
  )
}

export function Freelance() {
  const { lang } = useLang()
  const c = freelanceCopy[lang]
  useEffect(() => {
    function followLegacySection() {
      const url = new URL(window.location.href)
      if (url.hash === '#demo' || url.hash === '#excel') {
        url.hash = 'tools'
        window.history.replaceState(window.history.state, '', url)
      }
      if (Object.hasOwn(serviceIcons, url.hash.slice(1))) {
        const example = document.getElementById(url.hash.slice(1))
        const details = example?.closest('details')
        if (details) details.open = true
        example?.scrollIntoView({ block: 'center' })
      } else if (
        ['/', '/fr/'].includes(url.pathname) &&
        ['#expertise', '#projects', '#experience', '#about', '#contact', '#agentic-ai'].includes(url.hash)
      ) {
        url.pathname = url.pathname === '/fr/' ? '/fr/about/' : '/about/'
        window.location.replace(url)
      }
    }
    followLegacySection()
    window.addEventListener('hashchange', followLegacySection)
    return () => window.removeEventListener('hashchange', followLegacySection)
  }, [])

  return (
    <main id="main" className="freelance shell" tabIndex={-1}>
      <section id="hero" className="calling-card" aria-labelledby="name">
        <Image key={`photo-${lang}`} className="rivage-photo" src="/images/profile/dany-portrait.webp" alt="" width={724} height={1086} priority />
        <div key={lang} className="rivage-copy">
          <div className={`salute salute-${lang}`}>
            <ChevronLeft aria-hidden="true" />
            <Greeting french={lang === 'fr'} />
            <ChevronRight aria-hidden="true" />
          </div>
          <h1 id="name">{personal.firstName} <span>{personal.lastName}</span></h1>
          <p className="rivage-role">{c.role}</p>
          <p className="rivage-offer">{c.offer}</p>
          <div className="rivage-paths">
            <a href="#services"><strong>Freelance</strong> {c.learnMore}</a>
            <a href={siteHref('/about/', lang)}><strong>{c.profile}</strong> {c.portfolio}</a>
          </div>
          <div className="rivage-contact">
            <a href="#quote"><Mail size={16} aria-hidden="true" />{c.contactAction}</a>
            <a href={'mailto:' + personal.email}>{personal.email}</a>
          </div>
          <section className="credentials" aria-label={c.schools}>
            <a href={siteHref('/about/#about', lang)} title={site[lang].education.map(({ school }) => school).join(' / ')}>
              <GraduationCap size={17} aria-hidden="true" />Polytechnique Montréal / Grenoble
            </a>
            <a href={researchLinks.arxiv} title={`${c.publication} · ${paperTitle}`} target="_blank" rel="noopener noreferrer">
              <FileText size={15} aria-hidden="true" />{c.research}
            </a>
          </section>
        </div>
      </section>
      <QuoteForm />
      <section id="services" tabIndex={-1} aria-labelledby="services-heading">
        <div className="service-intro">
          <p className="path-label" id="services-heading">{c.services}</p>
          <h2>{c.question}</h2>
        </div>
        <div className="service-choices">
          {c.pillars.map(pillar => {
            const Icon = serviceIcons[pillar.id]
            return (
              <details key={pillar.id} name="specialty" open={pillar.id === 'tools'}>
                <summary onClick={event => {
                  if (event.currentTarget.closest('details')?.open && window.matchMedia('(min-width: 801px)').matches) {
                    event.preventDefault()
                  }
                }}>
                  <Icon size={21} strokeWidth={1.65} aria-hidden="true" />
                  {pillar.title}
                  <ChevronDown size={17} aria-hidden="true" />
                </summary>
                <div className="service-answer" id={pillar.id} tabIndex={-1}>
                  <h3>{pillar.action}</h3>
                  <dl>
                    <div><dt>{c.today}</dt><dd>{pillar.situation}</dd></div>
                    <div><dt>{c.solution}</dt><dd>{pillar.example}</dd></div>
                  </dl>
                  <a className="button-primary" href={`#quote-${pillar.id}`}>
                    {pillar.cta}<ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                </div>
              </details>
            )
          })}
        </div>
      </section>
    </main>
  )
}
