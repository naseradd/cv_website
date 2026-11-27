'use client'
import { useState } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  CircleDot,
  FileSpreadsheet,
  GitCompareArrows,
  History,
  Inbox,
  Monitor,
  RotateCcw,
} from 'lucide-react'
import { useLang } from '@/lib/i18n'
import { personal } from '@/data/personal'
import { freelanceCopy } from './copy'
import { QuoteForm } from './QuoteForm'

type Copy = typeof freelanceCopy.en

function RequestDemo({ c }: { c: Copy }) {
  const [approved, setApproved] = useState(false)
  const current = approved ? 2 : 1
  return (
    <section className="request-demo" id="demo" aria-label={c.demo}>
      <div className="demo-chrome">
        <span>
          <Inbox size={17} />
          {c.queue}
        </span>
        <span className="demo-label">{c.demo}</span>
      </div>
      <div className="demo-content">
        <div className="ticket-head">
          <span className="ticket-id">REQ–024</span>
          <span className="ticket-id">{approved ? c.done : c.pending}</span>
        </div>
        <div className="ticket-product">
          <span className="product-icon">
            <Monitor size={25} />
          </span>
          <div>
            <p>{c.request}</p>
            <h2>{c.item}</h2>
          </div>
        </div>
        <dl className="ticket-meta">
          <div>
            <dt>{c.requester}</dt>
            <dd>{c.team}</dd>
          </div>
          <div>
            <dt>{c.cost}</dt>
            <dd>{c.amount}</dd>
          </div>
        </dl>
        <ol className="request-route" aria-label={c.request}>
          {c.route.map((label, index) => (
            <li
              key={index}
              data-stage={
                index < current ? 'done' : index === current ? 'now' : 'later'
              }
              aria-current={index === current ? 'step' : undefined}
            >
              <span aria-hidden="true">
                {index < current ? (
                  <Check size={13} />
                ) : index === current ? (
                  <CircleDot size={13} />
                ) : (
                  <span className="route-dot" />
                )}
              </span>
              {label}
            </li>
          ))}
        </ol>
        <div className="ticket-log">
          <h3>
            <History size={15} />
            {c.history}
          </h3>
          <ol>
            <li>{c.filed}</li>
            {approved && <li>{c.accepted}</li>}
          </ol>
        </div>
        <div className="ticket-next" aria-live="polite">
          <strong>{c.next}</strong>
          <p>{approved ? c.after : c.before}</p>
        </div>
        <button
          type="button"
          className={'demo-action ' + (approved ? 'restart' : '')}
          onClick={() => setApproved(!approved)}
        >
          {approved ? <RotateCcw size={16} /> : <Check size={17} />}{' '}
          {approved ? c.reset : c.approve}
        </button>
        <noscript>
          <style>{'.demo-action,.demo-jump{display:none}'}</style>
          <p>{c.static}</p>
        </noscript>
      </div>
    </section>
  )
}

function Sample({
  c,
  index,
  source,
}: {
  c: Copy
  index: number
  source: string
}) {
  const Icon = index === 0 ? FileSpreadsheet : GitCompareArrows
  return (
    <figure className="workflow-sample">
      <figcaption>
        <span>
          <Icon size={17} />
          {source}
        </span>
        <small>{c.preview}</small>
      </figcaption>
      {index === 0 ? (
        <table>
          <thead>
            <tr>
              {c.columns.map((label) => (
                <th key={label} scope="col">
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {['C-104', 'C-105', 'C-104'].map((ref, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td>{ref}</td>
                <td>
                  <span className={i === 2 ? 'flag' : 'pass'}>
                    {i === 2 ? c.duplicate : c.valid}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <dl className="amount-check">
          {[c.order, c.invoice, c.difference].map((label, i) => (
            <div key={i}>
              <dt>{label}</dt>
              <dd>{c.amounts[i]}</dd>
            </div>
          ))}
        </dl>
      )}
    </figure>
  )
}

export function Freelance() {
  const { lang } = useLang()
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
            <div className="freelance-actions">
              <a className="button-primary" href="#quote">
                {c.cta}
                <ArrowUpRight size={17} />
              </a>
              <a className="demo-jump" href="#demo">
                {c.demoLink}
                <ArrowDown size={15} />
              </a>
            </div>
          </div>
          <RequestDemo c={c} />
        </section>
        <section className="delivery">
          <div className="delivery-lead">
            <h2>{c.method}</h2>
            <p>{c.proof}</p>
            <a className="text-link" href="/#experience">
              {c.career}
              <ArrowUpRight size={15} />
            </a>
          </div>
          <ol>
            {c.steps.map(([title, text], i) => (
              <li key={i}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </section>
        <section className="other-work">
          <h2>{c.others}</h2>
          <div>
            {c.examples.map(([title, text, source], i) => (
              <article key={i}>
                <h3>{title}</h3>
                <p>{text}</p>
                <Sample c={c} index={i} source={source} />
              </article>
            ))}
          </div>
        </section>
        <section id="quote" className="quote">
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
