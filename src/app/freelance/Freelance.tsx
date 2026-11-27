'use client'
import { useState, type FormEvent } from 'react'
import {
  ArrowDownRight,
  ArrowUpRight,
  FileSpreadsheet,
  ListChecks,
  PanelsTopLeft,
  Workflow,
} from 'lucide-react'
import { useLang } from '@/lib/i18n'
import { personal } from '@/data/personal'
import { freelanceCopy } from './copy'

const icons = [ListChecks, PanelsTopLeft, Workflow]

export function Freelance() {
  const { lang } = useLang()
  const c = freelanceCopy[lang]
  const [flow, setFlow] = useState('')
  const [timing, setTiming] = useState('')
  const [status, setStatus] = useState<'copied' | 'opened' | 'manual' | null>(
    null,
  )
  const body = [
    flow.trim(),
    timing.trim() && c.timing.replace(/ \(.*\)/, '') + ' — ' + timing.trim(),
  ]
    .filter(Boolean)
    .join('\n\n')

  async function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (!flow.trim()) {
      const field = form.elements.namedItem('workflow') as HTMLTextAreaElement
      field.setCustomValidity(c.problem)
      field.reportValidity()
      return
    }
    const action = (event.nativeEvent as SubmitEvent)
      .submitter as HTMLButtonElement | null
    if (action?.value === 'copy') {
      try {
        await navigator.clipboard.writeText(body)
        setStatus('copied')
      } catch {
        setStatus('manual')
      }
      return
    }
    setStatus('opened')
    window.location.href =
      'mailto:' +
      personal.email +
      '?subject=' +
      encodeURIComponent(c.subject) +
      '&body=' +
      encodeURIComponent(body)
  }

  return (
    <main id="main" className="freelance" tabIndex={-1}>
      <div className="shell">
        <section id="hero" className="freelance-hero">
          <div>
            <p className="eyebrow">FREELANCE / MONTRÉAL</p>
            <h1>{c.title}</h1>
            <p className="freelance-intro">{c.intro}</p>
            <a className="button-primary" href="#quote">
              {c.cta}
              <ArrowDownRight size={18} />
            </a>
          </div>
          <figure className="import-example">
            <figcaption>{c.example}</figcaption>
            <div className="import-panel">
              <FileSpreadsheet aria-hidden="true" size={30} />
              <h2>{c.file}</h2>
              <p className="import-total">
                <strong>120</strong> {c.rows}
              </p>
              <div className="import-meter" aria-hidden="true" />
              <ul>
                <li>
                  <i />
                  116 {c.ready}
                </li>
                <li>
                  <i />4 {c.review}
                </li>
              </ul>
              <div className="import-step">
                <ListChecks size={18} />
                {c.check}
              </div>
            </div>
          </figure>
        </section>
        <section className="freelance-services">
          <h2>{c.services}</h2>
          <div>
            {c.options.map(([title, detail], i) => {
              const Icon = icons[i]
              return (
                <article key={i}>
                  <Icon aria-hidden="true" size={28} />
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </article>
              )
            })}
          </div>
        </section>
        <section id="quote" className="quote">
          <div>
            <h2>{c.quote}</h2>
            <p>{c.desc}</p>
            <a className="text-link" href={'mailto:' + personal.email}>
              {personal.email}
              <ArrowUpRight size={16} />
            </a>
          </div>
          <noscript>
            <style>{'.quote-form{display:none}'}</style>
            <a href={'mailto:' + personal.email}>{c.direct} ↗</a>
          </noscript>
          <form className="quote-form" onSubmit={prepare}>
            <label htmlFor="workflow">{c.problem}</label>
            <textarea
              id="workflow"
              name="workflow"
              rows={4}
              maxLength={1500}
              required
              value={flow}
              placeholder={c.hint}
              onChange={(e) => {
                e.target.setCustomValidity('')
                setFlow(e.target.value)
                setStatus(null)
              }}
            />
            <label htmlFor="timing">{c.timing}</label>
            <input
              id="timing"
              maxLength={120}
              value={timing}
              placeholder={c.timingHint}
              onChange={(e) => {
                setTiming(e.target.value)
                setStatus(null)
              }}
            />
            <p>{c.note}</p>
            <div className="quote-actions">
              <button className="button-primary" type="submit">
                {c.open}
                <ArrowUpRight size={16} />
              </button>
              <button className="text-link" type="submit" value="copy">
                {c.copy}
              </button>
            </div>
            <span role="status">{status && c[status]}</span>
            {status === 'manual' && (
              <label>
                {c.draft}
                <textarea
                  readOnly
                  rows={5}
                  value={body}
                  onFocus={(e) => e.target.select()}
                />
              </label>
            )}
          </form>
        </section>
      </div>
    </main>
  )
}
