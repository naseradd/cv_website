import { personal } from '@/data/personal'

const measurementId = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID || ''
export const consentKey = 'portfolio-analytics-consent'
export type Consent = 'granted' | 'denied'

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    [flag: `ga-disable-${string}`]: boolean | undefined
  }
}

export function analyticsAvailable() {
  return /^G-[A-Z0-9]+$/.test(measurementId) && window.location.origin === personal.website
}

let initialized = false
let collecting = false

export function applyConsent(choice: Consent | null) {
  if (!analyticsAvailable()) return
  const allowed = choice === 'granted'
  if (collecting === allowed) return
  collecting = allowed
  window[`ga-disable-${measurementId}`] = !allowed
  if (!allowed) {
    window.gtag?.('consent', 'update', { analytics_storage: 'denied' })
    for (const name of ['_ga', '_ga_' + measurementId.slice(2)]) {
      document.cookie = name + '=; Max-Age=0; Path=/; Secure; SameSite=Lax'
    }
    return
  }

  window.dataLayer ??= []
  window.gtag ??= function () { window.dataLayer!.push(arguments) }
  if (!initialized) {
    window.gtag('consent', 'default', {
      analytics_storage: 'denied', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied',
    })
  }
  window.gtag('consent', 'update', { analytics_storage: 'granted' })
  if (initialized) return
  initialized = true
  window.gtag('js', new Date())
  window.gtag('config', measurementId, {
    allow_google_signals: false, allow_ad_personalization_signals: false, cookie_domain: 'none',
  })
  const tag = document.createElement('script')
  tag.async = true
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId
  document.head.appendChild(tag)
}

export function trackResumeDownload(language: string) {
  if (collecting) window.gtag?.('event', 'cv_download', { cv_language: language })
}

export function trackConfirmedQuote() {
  if (collecting) window.gtag?.('event', 'generate_lead', { method: 'quote_form' })
}
