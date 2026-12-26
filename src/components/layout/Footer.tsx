'use client'
import { ArrowUp, Mail } from 'lucide-react'
import { LinkedInIcon } from '@/components/ui/LinkedInIcon'
import { siteHref, useLang } from '@/lib/i18n'
import { personal } from '@/data/personal'
import { site } from '@/data/site'
import { AnalyticsPreferences } from '@/components/ui/AnalyticsPreferences'
import { FooterPreview } from './FooterPreview'

export function Footer() {
  const { lang } = useLang()
  const copy = site[lang]
  return (
    <>
      <FooterPreview french={lang === 'fr'} />
      <footer id="contact" className="site-footer">
      <div className="shell footer-inner" id="signature">
        <div className="footer-meta">
          <span>© {new Date().getFullYear()} <a className="wordmark" href={siteHref('/', lang)}>{personal.name}</a></span>
          <AnalyticsPreferences />
        </div>
        <div className="footer-contact">
          <a href={`mailto:${personal.email}`}>
            <Mail size={17} strokeWidth={1.7} aria-hidden="true" />
            {personal.email}
          </a>
          <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" aria-label={copy.linkedinProfileCta}>
            <LinkedInIcon />
            LinkedIn
          </a>
        </div>
        <a className="back-top icon-button" href="#hero" aria-label={copy.backTop}>
          <ArrowUp size={18} aria-hidden="true" />
        </a>
      </div>
      </footer>
    </>
  )
}
