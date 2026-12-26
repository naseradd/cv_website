'use client'

import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { ArrowDown, ArrowUp, ArrowUpRight, CheckCircle2, X } from 'lucide-react'
import { personal } from '@/data/personal'
import { site } from '@/data/site'
import { useLang } from '@/lib/i18n'
import { trackConfirmedQuote } from '@/lib/analytics'
import { freelanceCopy } from './copy'

const endpoint = process.env.NEXT_PUBLIC_QUOTE_ENDPOINT || '/api/quote'
const formSubmit = endpoint.startsWith('https://formsubmit.co/')
const submissionEndpoint = formSubmit
  ? endpoint.replace('https://formsubmit.co/', 'https://formsubmit.co/ajax/')
  : endpoint

const NAME = 0, TOPIC = 1, MESSAGE = 2, EMAIL = 3, PREVIEW = 4
const generalSteps = [NAME, TOPIC, MESSAGE, EMAIL, PREVIEW]
const serviceSteps = [MESSAGE, NAME, EMAIL, PREVIEW]
const initialPage = { step: NAME, previous: -1, editing: false }
const sources = ['services', ...freelanceCopy.fr.pillars.map(pillar => pillar.id)] as const
type Source = typeof sources[number] | 'hero' | ''

export function QuoteForm() {
  const { lang, setLang } = useLang()
  const { contact: c, pillars, quote } = freelanceCopy[lang]
  const [source, setSource] = useState<Source | null>(null)
  const ready = source !== null
  const [page, setPage] = useState(initialPage)
  const { step, previous, editing } = page
  const steps = source && source !== 'hero' && source !== 'services' ? serviceSteps : generalSteps
  const position = editing ? steps.length - 1 : steps.indexOf(step)
  const [topic, setTopic] = useState<string>()
  const selected = pillars.find(pillar => pillar.id === topic)
  const [invalid, setInvalid] = useState(false)
  const [preview, setPreview] = useState<string[]>([])
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const form = useRef<HTMLFormElement>(null)
  const close = useRef<HTMLAnchorElement>(null)
  const trigger = useRef<HTMLAnchorElement | null>(null)
  const confirmation = useRef<HTMLDivElement>(null)
  const failure = useRef<HTMLParagraphElement>(null)
  const sending = useRef(false)
  const requestId = useRef('')
  const backTo = source || 'hero'
  const busy = status === 'sending'

  // The fragment, unlike an onClick handler, also records taps before hydration.
  useEffect(() => {
    function followLink() {
      const hash = window.location.hash
      const origin = sources.find(id => hash === `#quote-${id}` ||
        (hash === '#quote' && window.history.state?.quoteOrigin === id))
      if (!origin && hash !== '#quote') {
        setSource('')
        return
      }
      const href = origin ? `#quote-${origin}` : '#quote'
      trigger.current = document.querySelector(`a[href="${href}"]`)
      setSource(origin ?? 'hero')
      if (origin && hash !== '#quote') {
        window.history.replaceState({ ...window.history.state, quoteOrigin: origin }, '', '#quote')
      }
      if (!sending.current) {
        const fromService = origin && origin !== 'services'
        if (fromService) setTopic(origin)
        setPage(fromService ? { ...initialPage, step: MESSAGE } : initialPage)
        setInvalid(false)
        setStatus(current => current === 'error' ? 'idle' : current)
      }
    }
    followLink()
    window.addEventListener('hashchange', followLink)
    return () => window.removeEventListener('hashchange', followLink)
  }, [])

  useLayoutEffect(() => {
    if (!source) {
      // Wait until the page is visible again before restoring keyboard focus.
      if (trigger.current) {
        const details = trigger.current.closest('details')
        if (details) details.open = true
        trigger.current.focus()
        trigger.current = null
      }
      return
    }
    if (confirmation.current) {
      confirmation.current.focus()
      return
    }
    const slide = form.current?.querySelector<HTMLElement>('[data-current]')
    if (!slide) return
    slide.scrollTop = 0
    const focusField = previous !== -1 || window.matchMedia('(pointer: fine)').matches
    const control = focusField && slide.querySelector<HTMLElement>('input:not([type=hidden]), textarea, [aria-pressed=true]')
    const target = control || slide.querySelector('h2')
    target?.focus({ preventScroll: true })
  }, [source, step, previous, status === 'done'])

  useEffect(() => {
    requestId.current = ''
  }, [topic, lang])

  useEffect(() => {
    if (status === 'error' && source && step === PREVIEW) failure.current?.focus()
  }, [status, source, step])

  function field(index: number) {
    return form.current!.elements.namedItem(['name', '', 'message', 'email'][index]) as HTMLInputElement | HTMLTextAreaElement
  }

  function go(next: number, edit = false) {
    setInvalid(false)
    if (next === PREVIEW) {
      setPreview([field(NAME).value, '', field(MESSAGE).value, field(EMAIL).value])
    }
    setPage({ step: next, previous: step, editing: edit })
  }

  function back() {
    if (busy) return
    if ((position === 0 && !editing) || status === 'done') {
      close.current?.click()
    } else if (editing) {
      if (step !== TOPIC) field(step).value = preview[step]
      go(PREVIEW)
    } else {
      go(steps[position - 1])
    }
  }

  function advance() {
    const input = field(step)
    if (!input.value.trim() || !input.validity.valid) {
      setInvalid(true)
      input.focus()
      return
    }
    go(editing ? PREVIEW : steps[position + 1])
  }

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.nativeEvent.isComposing) return
    if (event.key === 'Escape') {
      event.preventDefault()
      if (!event.repeat) back()
    } else if (event.key === 'Enter' && step !== TOPIC && step !== PREVIEW &&
      event.target === field(step) && (step !== MESSAGE || event.ctrlKey || event.metaKey)) {
      event.preventDefault()
      if (!event.repeat) advance()
    }
  }

  async function send() {
    if (sending.current || step !== PREVIEW) return
    // Only send reviewed values and fixed metadata, never arbitrary form fields.
    const trap = formSubmit ? '_honey' : '_gotcha'
    const fields = new URLSearchParams({
      name: preview[NAME].trim(),
      email: preview[EMAIL].trim(),
      message: preview[MESSAGE].trim(),
      topic: selected?.topic ?? c.other,
      language: lang,
      _subject: c.subject,
      [trap]: String(new FormData(form.current!).get(trap) ?? ''),
    })
    if (typeof crypto.randomUUID === 'function') {
      requestId.current ||= crypto.randomUUID()
      fields.set('request_id', requestId.current)
    }
    sending.current = true
    setStatus('sending')
    const controller = new AbortController()
    // The mail relay can deliver the email before acknowledging the POST.
    const timeout = window.setTimeout(() => controller.abort(), formSubmit ? 120_000 : 20_000)
    try {
      const response = await fetch(submissionEndpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: fields,
        signal: controller.signal,
        credentials: 'omit',
        referrerPolicy: 'strict-origin',
        redirect: 'error',
      })
      if (!response.ok) throw new Error('Request not accepted')
      const result = await response.json()
      // FormSubmit also returns HTTP 200 while recipient activation is pending.
      const accepted = formSubmit
        ? result?.success === true || result?.success === 'true'
        : result?.ok === true || (typeof result?.next === 'string' && !result.errors)
      if (!accepted) {
        throw new Error('Missing receipt')
      }
      setStatus('done')
    } catch {
      setStatus('error')
      return
    } finally {
      clearTimeout(timeout)
      sending.current = false
    }
    trackConfirmedQuote(lang)
  }

  function slide(index: number, content: ReactNode) {
    const active = index === step
    return (
      <div
        className="quote-slide"
        data-current={active || undefined}
        data-leaving={previous === index || undefined}
        inert={ready && !active}
      >
        <div className="quote-content">{content}</div>
      </div>
    )
  }

  function question(index: number, id: string, control: ReactNode) {
    return slide(index, <>
      <h2 tabIndex={-1}><label htmlFor={id}>{c.headings[index]}</label></h2>
      {control}
      {index === MESSAGE && <p id="quote-deadline">{c.deadline}</p>}
      {ready && <>
        <p className="quote-error" id={`${id}-error`} role="alert">
          {invalid && index === step && c.errors[index]}
        </p>
        <div className="quote-actions">
          <button type="button" className="quote-primary" onClick={advance}>
            {editing || index === EMAIL ? c.review : c.next}<ArrowDown aria-hidden="true" />
          </button>
          <span className="quote-shortcut">{index === MESSAGE && 'Ctrl / ⌘ + '}{c.enter}</span>
        </div>
      </>}
    </>)
  }

  function attributes(index: number, id: string) {
    return {
      id, required: true, readOnly: busy,
      'aria-invalid': index === step && invalid || undefined,
      'aria-describedby': [index === MESSAGE && 'quote-deadline', ready && `${id}-error`].filter(Boolean).join(' ') || undefined,
    }
  }

  const options = [...pillars, { id: '', topic: c.other }]
  return (
    <section id="quote" className="quote" data-open={!!source || undefined}
      aria-label={quote} tabIndex={-1} onKeyDown={onKeyDown}>
      {sources.map(id => <span key={id} hidden className="quote-anchor" id={`quote-${id}`} />)}
      <div className="quote-head">
        <strong>{personal.name}</strong>
        <nav aria-label={c.language}>
          {ready && (['fr', 'en'] as const).map(value => (
            <button key={value} type="button" lang={value}
              aria-label={value === 'en' ? 'English' : 'Français'}
              aria-pressed={value === lang} disabled={busy} onClick={() => setLang(value)}>
              {value.toUpperCase()}
            </button>
          ))}
          <a ref={close} href={`#${backTo}`} aria-label={site[lang].close}
            onClick={event => {
              event.preventDefault()
              window.location.replace(`#${backTo}`)
            }}>
            <X aria-hidden="true" />
          </a>
        </nav>
      </div>
      {status === 'done' ? (
        <div className="quote-success" ref={confirmation} role="status" tabIndex={-1}>
          <div className="quote-content">
            <CheckCircle2 aria-hidden="true" size={32} />
            <h2>{c.done}</h2>
            <p>{c.reply}</p>
          </div>
        </div>
      ) : (
        <form ref={form} method="post" action={endpoint} className="quote-form"
          data-enhanced={ready || undefined}
          data-reverse={editing || steps.indexOf(previous) > position || undefined}
          onSubmit={event => event.preventDefault()}
          onInput={() => {
            setInvalid(false)
            requestId.current = ''
            if (status === 'error') setStatus('idle')
          }}>
          {/* Block implicit submissions (Enter), including in the native form. */}
          <button type="submit" hidden disabled />
          {question(NAME, 'quote-name', (
            <input {...attributes(NAME, 'quote-name')} name="name" autoComplete="name"
              maxLength={120} placeholder={c.name} enterKeyHint="next" />
          ))}
          {slide(TOPIC, <>
            <h2 id="quote-subject" tabIndex={-1}>{c.headings[TOPIC]}</h2>
            {ready ? (
              <div className="quote-choices" role="group" aria-labelledby="quote-subject">
                {options.map(option => (
                  <button type="button" key={option.id} aria-pressed={topic === option.id}
                    onClick={() => {
                      setTopic(option.id)
                      go(editing ? PREVIEW : MESSAGE)
                    }}>
                    <span>{option.topic}</span><ArrowDown aria-hidden="true" />
                  </button>
                ))}
                <input type="hidden" name="topic" value={selected?.topic ?? c.other} />
              </div>
            ) : (
              <select name="topic" aria-labelledby="quote-subject" defaultValue={c.other}>
                {options.map(option => <option key={option.id}>{option.topic}</option>)}
              </select>
            )}
          </>)}
          {question(MESSAGE, 'quote-need', (
            <textarea {...attributes(MESSAGE, 'quote-need')} name="message" rows={3}
              maxLength={3000} placeholder={selected?.prompt ?? c.example} />
          ))}
          {question(EMAIL, 'quote-email', (
            <input {...attributes(EMAIL, 'quote-email')} type="email" name="email"
              maxLength={254} autoComplete="email" autoCapitalize="none" spellCheck={false}
              placeholder={c.email} enterKeyHint="done" />
          ))}
          <div hidden aria-hidden="true">
            <label>Website<input name={formSubmit ? '_honey' : '_gotcha'} tabIndex={-1} autoComplete="off" /></label>
          </div>
          <input type="hidden" name="language" value={lang} />
          <input type="hidden" name="_subject" value={c.subject} />
          {ready ? slide(PREVIEW, <>
            <h2 tabIndex={-1} aria-describedby="quote-notice">{c.headings[PREVIEW]}</h2>
            <p id="quote-notice">{c.notice}</p>
            <dl>
              {c.labels.map((label, index) => (
                <div key={index}>
                  <dt>{label}</dt>
                  <dd className="quote-answer">{index === TOPIC ? selected?.topic ?? c.other : preview[index]?.trim()}</dd>
                  <dd>
                    <button type="button" aria-label={`${c.edit} : ${label}`} disabled={busy}
                      onClick={() => go(index, true)}>{c.edit}</button>
                  </dd>
                </div>
              ))}
            </dl>
            <button type="button" className="quote-primary" onClick={send} disabled={busy}>
              {busy ? c.sending : c.send}<ArrowUpRight aria-hidden="true" />
            </button>
            {status === 'error' && (
              <p ref={failure} className="quote-error" role="alert" tabIndex={-1}>
                {c.error} <a href={`mailto:${personal.email}`}>{personal.email}</a>
              </p>
            )}
          </>) : (
            <div className="quote-native">
              <p>{c.notice}</p>
              <button className="quote-primary" type="submit">{c.send}<ArrowUpRight aria-hidden="true" /></button>
            </div>
          )}
        </form>
      )}
      {ready && status !== 'done' && (
        <div className="quote-foot">
          <button type="button" disabled={position === 0 || busy} onClick={back}>
            <ArrowUp aria-hidden="true" />{editing ? c.cancel : c.back}
          </button>
          {editing && <span className="quote-editing">{c.editing} : {c.labels[step]}</span>}
          <div className="quote-progress">
            <span role="status">{c.step(position + 1, steps.length)}</span>
            <span className="quote-track" aria-hidden="true">
              <span style={{ transform: `scaleX(${(position + 1) / steps.length})` }} />
            </span>
          </div>
        </div>
      )}
    </section>
  )
}
