'use client'
import { useEffect } from 'react'
import {
  ArrowDownRight,
  ArrowUpRight,
  GitBranch,
  Layers3,
  Workflow,
} from 'lucide-react'
import { siteHref, useLang } from '@/lib/i18n'
import { personal } from '@/data/personal'
import { freelanceCopy } from './copy'
import { QuoteForm } from './QuoteForm'

const offerIcons = [Layers3, Workflow, GitBranch]

export function Freelance() {
  const { lang } = useLang()
  useEffect(() => {
    // Old home-page bookmarks led to the portfolio, which now lives under /about/.
    function followLegacySection() {
      const url = new URL(window.location.href)
      if (url.hash === '#demo') {
        url.hash = 'tools'
        window.history.replaceState(window.history.state, '', url)
        document.getElementById('tools')?.scrollIntoView()
      } else if (['/', '/fr/'].includes(url.pathname) && ['#expertise', '#projects', '#experience', '#about', '#contact', '#agentic-ai'].includes(url.hash)) {
        url.pathname = url.pathname === '/fr/' ? '/fr/about/' : '/about/'
        window.location.replace(url)
      }
    }
    followLegacySection()
    window.addEventListener('hashchange', followLegacySection)
    return () => window.removeEventListener('hashchange', followLegacySection)
  }, [])
  const c = freelanceCopy[lang]
  return (
    <main id="main" className="freelance" tabIndex={-1}>
      <div className="shell">
        <section id="hero" className="freelance-hero">
          <div className="freelance-pitch">
            <p className="consultant">{c.role}</p>
            <h1>
              {c.title} <em>{c.accent}</em>
            </h1>
            <p className="freelance-intro">{c.intro}</p>
            <a className="button-primary" href="#quote">
              {c.cta}
              <ArrowUpRight size={17} />
            </a>
          </div>
          <nav className="offer-index" aria-labelledby="offer-index-title">
            <h2 id="offer-index-title">{c.indexLabel}</h2>
            {c.pillars.map((pillar, index) => {
              const Icon = offerIcons[index]
              return (
                <a key={pillar.id} href={'#' + pillar.id}>
                  <span className="offer-emblem">
                    <Icon size={22} />
                  </span>
                  <span>
                    <strong>{pillar.title}</strong>
                    <small>{pillar.summary}</small>
                  </span>
                  <ArrowDownRight size={18} />
                </a>
              )
            })}
          </nav>
        </section>
        <div className="offer-notes">
          {c.pillars.map((pillar, index) => {
            const Icon = offerIcons[index]
            return (
              <section
                key={pillar.id}
                id={pillar.id}
                className="offer-detail"
                aria-labelledby={pillar.id + '-title'}
                tabIndex={-1}
              >
                <div className="offer-description">
                  <Icon size={24} aria-hidden="true" />
                  <h2 id={pillar.id + '-title'}>{pillar.title}</h2>
                  <p>{pillar.body}</p>
                </div>
                <article className="project-note">
                  <h3>{pillar.exampleTitle}</h3>
                  <p>{pillar.example}</p>
                  <a className="text-link" href={siteHref(pillar.evidenceHref, lang)}>
                    {pillar.evidenceLink}
                    <ArrowUpRight size={15} />
                  </a>
                </article>
              </section>
            )
          })}
        </div>
        <section id="quote" className="quote" tabIndex={-1}>
          <div>
            <h2>{c.quote}</h2>
            <p>{c.desc}</p>
            <span className="email-label">{c.direct}</span>
            <a className="text-link" href={'mailto:' + personal.email}>
              {personal.email}
              <ArrowUpRight size={15} />
            </a>
          </div>
          <QuoteForm />
        </section>
      </div>
    </main>
  )
}
