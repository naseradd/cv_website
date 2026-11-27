'use client'
import { useEffect } from 'react'
import {
  ArrowDownRight,
  ArrowUpRight,
  Layers3,
  FileInput,
  FileOutput,
  ChartNoAxesColumn,
  Sheet,
  Sparkles,
  Workflow,
} from 'lucide-react'
import { siteHref, useLang } from '@/lib/i18n'
import { personal } from '@/data/personal'
import { freelanceCopy } from './copy'
import { QuoteForm } from './QuoteForm'

const excelIcons = [FileInput, FileOutput, ChartNoAxesColumn]
const offerIcons = [Layers3, Workflow, Sparkles]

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
      } else if (
        ['/', '/fr/'].includes(url.pathname) &&
        [
          '#expertise',
          '#projects',
          '#experience',
          '#about',
          '#contact',
          '#agentic-ai',
        ].includes(url.hash)
      ) {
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
                    <Icon size={22} aria-hidden="true" />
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
                className={
                  pillar.examples.length > 1
                    ? 'offer-detail offer-with-cases'
                    : 'offer-detail'
                }
                aria-labelledby={pillar.id + '-title'}
                tabIndex={-1}
              >
                <div className="offer-description">
                  <h2 id={pillar.id + '-title'}>
                    <Icon size={24} aria-hidden="true" />
                    <span>{pillar.title}</span>
                  </h2>
                  <p>{pillar.body}</p>
                </div>
                <div className="offer-cases">
                  {pillar.examples.map((example) => (
                    <article key={example.title} className="project-note">
                      <h3>{example.title}</h3>
                      <p>{example.text}</p>
                      {'href' in example && example.href && (
                        <a
                          className="text-link"
                          href={siteHref(example.href, lang)}
                        >
                          {example.link}
                          <ArrowUpRight size={15} aria-hidden="true" />
                        </a>
                      )}
                    </article>
                  ))}
                </div>
              </section>
            )
          })}
        </div>
        <section
          id="excel"
          className="excel-brief"
          aria-labelledby="excel-title"
        >
          <div>
            <h2 id="excel-title">
              <Sheet aria-hidden="true" />
              <span>{c.excel.title}</span>
            </h2>
            <p>{c.excel.body}</p>
            <a className="text-link" href="#quote">
              {c.excel.cta}
              <ArrowDownRight size={16} aria-hidden="true" />
            </a>
          </div>
          <ul>
            {c.excel.features.map((feature, index) => {
              const Icon = excelIcons[index]
              return (
                <li key={feature.title}>
                  <h3>
                    <Icon size={20} aria-hidden="true" />
                    <span>{feature.title}</span>
                  </h3>
                  <p>{feature.text}</p>
                </li>
              )
            })}
          </ul>
        </section>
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
