'use client'

import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { analyticsAvailable, applyConsent, consentKey, type Consent } from '@/lib/analytics'
import { useLang } from '@/lib/i18n'

const copy = {
  fr: {
    title: 'Mesure d’audience', settings: 'Préférences de confidentialité',
    body: 'Avec votre accord, j’utilise les cookies de Google Analytics pour compter les visites, voir quelles sections vous consultez et quels liens vous utilisez pour ouvrir ou télécharger mon CV, et compter les demandes de soumission reçues. Je peux aussi voir comment les visiteurs trouvent mon site et de quelle région ils le consultent. Vous pouvez changer votre choix en bas de page.',
    accept: 'Accepter', decline: 'Refuser', close: 'Fermer',
    granted: 'La mesure d’audience est activée.', denied: 'La mesure d’audience est désactivée.',
  },
  en: {
    title: 'Website analytics', settings: 'Privacy preferences',
    body: 'With your permission, I use Google Analytics cookies to count visits, see which sections you visit and which links you click to view or download my résumé, and count the quote requests I receive. I can also see how visitors found my site and roughly where they’re visiting from. You can change your choice at the bottom of the page.',
    accept: 'Accept', decline: 'Decline', close: 'Close',
    granted: 'Analytics are currently on.', denied: 'Analytics are currently off.',
  },
}

export function AnalyticsPreferences() {
  const { lang } = useLang()
  const c = copy[lang]
  const [available, setAvailable] = useState(false)
  const [open, setOpen] = useState(false)
  const [choice, setChoice] = useState<Consent | null>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const reopened = useRef(false)

  useEffect(() => {
    if (!analyticsAvailable()) return
    setAvailable(true)
    function sync() {
      let stored: string | null = null
      try { stored = localStorage.getItem(consentKey) } catch { /* Storage may be disabled. */ }
      const choice = stored === 'granted' || stored === 'denied' ? stored : null
      setChoice(choice)
      applyConsent(choice)
      setOpen(choice === null)
    }
    sync()
    function onStorage(event: StorageEvent) {
      if (event.key === consentKey || event.key === null) sync()
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  useEffect(() => {
    const panel = dialog.current
    if (!panel) return
    if (open) {
      if (!panel.open) panel.showModal()
      heading.current?.focus({ preventScroll: true })
    } else {
      panel.close()
      if (reopened.current) trigger.current?.focus({ preventScroll: true })
      reopened.current = false
    }
  }, [open, available])

  function choose(choice: Consent) {
    try { localStorage.setItem(consentKey, choice) } catch { /* Honor this choice for the current page. */ }
    applyConsent(choice)
    setChoice(choice)
    setOpen(false)
  }
  if (!available) return null

  return (
    <>
      <button ref={trigger} className="privacy-trigger" aria-expanded={open}
        aria-haspopup="dialog" aria-controls="analytics-dialog"
        onClick={() => { reopened.current = true; setOpen(true) }}>
        {c.settings}
      </button>
        <dialog ref={dialog} id="analytics-dialog" className="analytics-notice"
          aria-labelledby="analytics-title" aria-describedby="analytics-description"
          onKeyDown={(event) => {
            if (event.key !== 'Tab') return
            const buttons = event.currentTarget.querySelectorAll<HTMLButtonElement>('button')
            const first = buttons[0]
            const last = buttons[buttons.length - 1]
            if (event.shiftKey && (document.activeElement === first || document.activeElement === heading.current)) {
              event.preventDefault()
              last?.focus()
            } else if (!event.shiftKey && document.activeElement === last) {
              event.preventDefault()
              first?.focus()
            }
          }}
          onCancel={(event) => { event.preventDefault(); setOpen(false) }}>
          <button className="analytics-close" aria-label={c.close} onClick={() => setOpen(false)}>
            <X size={20} aria-hidden="true" />
          </button>
          <h2 id="analytics-title" tabIndex={-1} ref={heading}>{c.title}</h2>
          <p id="analytics-description">{c.body}</p>
          {choice && <p>{c[choice]}</p>}
          <div className="analytics-actions">
            <button onClick={() => choose('denied')}>{c.decline}</button>
            <button onClick={() => choose('granted')}>{c.accept}</button>
          </div>
        </dialog>
    </>
  )
}
