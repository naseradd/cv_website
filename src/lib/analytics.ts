import { personal } from '@/data/personal'
import type { SiteLanguage } from './site-pages'
import { observeSectionViews } from './section-views'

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
let stopSectionViews: (() => void) | undefined

const sectionsByGroup = {
  services: { hero: 'intro', engineering: 'engineering', tools: 'tools', ai: 'ai', support: 'support', quote: 'quote' },
  profile: { hero: 'presentation', expertise: 'expertise', 'agentic-ai': 'agentic-ai', projects: 'projects',
    experience: 'experience', about: 'education', contact: 'contact' },
}

type ResumeAction = 'cv_view' | 'cv_download'
export type ResumePlacement = 'header' | 'hero' | 'contact' | 'footer'
const viewed = new Set<string>()
const profileSections = new Map<string, SiteLanguage>()

function context(language: SiteLanguage = document.documentElement.lang === 'fr' ? 'fr' : 'en') {
  return {
    page_group: /\/about\/?$/.test(window.location.pathname) ? 'profile' as const : 'services' as const,
    site_language: language,
  }
}

function track(event: string, params: Record<string, string>) {
  if (collecting) window.gtag?.('event', event, params)
}

function startSectionViews() {
  const group = context().page_group
  const sections = new Map<HTMLElement, string>()
  for (const [anchor, id] of Object.entries(sectionsByGroup[group])) {
    const section = document.getElementById(anchor)
    if (section && !viewed.has(id)) sections.set(section, id)
  }
  stopSectionViews = observeSectionViews(sections, section_id => {
    if (viewed.has(section_id)) return
    viewed.add(section_id)
    const params = context()
    if (group === 'profile') profileSections.set(section_id, params.site_language)
    track('section_view', { ...params, section_id })
  })
}

export function applyConsent(choice: Consent | null) {
  if (!analyticsAvailable()) return
  const allowed = choice === 'granted'
  if (collecting === allowed) return
  collecting = allowed
  window[`ga-disable-${measurementId}`] = !allowed
  if (!allowed) {
    stopSectionViews?.()
    profileSections.clear()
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
  startSectionViews()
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

export function trackResume(action: ResumeAction, language: SiteLanguage, pdf: SiteLanguage, placement: ResumePlacement) {
  const params = context(language)
  track(action, { ...params, section_id: placement, cv_language: pdf })
  // Carry each qualifying section into the CV report with its viewing language.
  for (const [section_id, site_language] of profileSections) {
    track(`profile_section_before_${action}`, { ...params, section_id, site_language, cv_language: pdf })
  }
}

export function trackConfirmedQuote(language: SiteLanguage) {
  track('generate_lead', { ...context(language), section_id: 'quote', method: 'quote_form' })
}
