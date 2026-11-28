'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { useLang } from '@/lib/i18n'
import { trackConfirmedQuote } from '@/lib/analytics'

const endpoint = process.env.NEXT_PUBLIC_QUOTE_ENDPOINT || '/api/quote'
const formSubmit = endpoint.startsWith('https://formsubmit.co/')
const submissionEndpoint = formSubmit
  ? endpoint.replace('https://formsubmit.co/', 'https://formsubmit.co/ajax/')
  : endpoint
const copy = {
  fr: {
    email: 'Votre courriel',
    need: 'Sur quoi aimeriez-vous que je travaille ?',
    example:
      'On suit les demandes dans Excel, mais il faut fouiller dans les courriels pour savoir qui les a approuvées.',
    send: 'Envoyer ma demande',
    sending: 'Envoi en cours…',
    done: 'Demande reçue',
    reply: 'Je vous répondrai à l’adresse indiquée.',
    error:
      'La réception n’a pas pu être confirmée. Votre message est toujours dans le formulaire. Vous pouvez réessayer ou me joindre par courriel.',
  },
  en: {
    email: 'Your email',
    need: 'What would you like me to work on?',
    example:
      'We track requests in Excel, but we have to dig through email to see who approved them.',
    send: 'Send my request',
    sending: 'Sending…',
    done: 'Request received',
    reply: 'I’ll reply to the email address you provided.',
    error:
      'We couldn’t confirm receipt. Your message is still here. You can try again or contact me by email.',
  },
}

export function QuoteForm() {
  const { lang } = useLang()
  const c = copy[lang]
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>(
    'idle',
  )
  const sending = useRef(false)
  const requestId = useRef('')
  const confirmation = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (status === 'done') confirmation.current?.focus()
  }, [status])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending.current) return
    const form = event.currentTarget
    const message = form.elements.namedItem('message') as HTMLTextAreaElement
    if (!message.value.trim()) {
      message.setCustomValidity(c.need)
      message.reportValidity()
      return
    }
    const fields = new URLSearchParams()
    for (const [key, value] of new FormData(form))
      fields.set(key, String(value).trim())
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

  if (status === 'done') {
    return (
      <div
        ref={confirmation}
        className="quote-form quote-success"
        role="status"
        tabIndex={-1}
      >
        <CheckCircle2 aria-hidden="true" size={28} />
        <h3>{c.done}</h3>
        <p>{c.reply}</p>
      </div>
    )
  }

  return (
    <form
      method="post"
      action={endpoint}
      onSubmit={submit}
      className="quote-form"
      onChange={() => {
        requestId.current = ''
        if (status === 'error') setStatus('idle')
      }}
    >
      <div className="quote-field">
        <label htmlFor="quote-email">{c.email}</label>
        <input
          type="email"
          id="quote-email"
          name="email"
          autoComplete="email"
          maxLength={254}
          required
          readOnly={status === 'sending'}
        />
      </div>
      <div className="quote-field">
        <label htmlFor="quote-need">{c.need}</label>
        <textarea
          id="quote-need"
          name="message"
          rows={4}
          maxLength={3000}
          required
          readOnly={status === 'sending'}
          placeholder={c.example}
          onInput={(e) => e.currentTarget.setCustomValidity('')}
        />
      </div>
      <div hidden className="quote-honey" aria-hidden="true">
        <label>
          Website
          <input name={formSubmit ? '_honey' : '_gotcha'} tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <input type="hidden" name="language" value={lang} />
      <input
        type="hidden"
        name="_subject"
        value={
          lang === 'fr'
            ? 'Demande de soumission freelance'
            : 'Freelance quote request'
        }
      />
      <button
        type="submit"
        className="button-primary quote-submit"
        disabled={status === 'sending'}
      >
        {status === 'sending' ? c.sending : c.send}{' '}
        <ArrowUpRight aria-hidden="true" size={16} />
      </button>
      {status === 'error' && (
        <p className="quote-feedback quote-error" role="alert">
          {c.error}
        </p>
      )}
    </form>
  )
}
