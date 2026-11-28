'use client'
import { ArrowUpRight, ArrowUp } from 'lucide-react'
import { siteHref, useLang } from '@/lib/i18n'
import { personal } from '@/data/personal'
import { site, resumes } from '@/data/site'
import { LinkedInIcon } from '@/components/ui/LinkedInIcon'
import { AnalyticsPreferences } from '@/components/ui/AnalyticsPreferences'
import { trackResume } from '@/lib/analytics'

export function Footer() {
  const { lang } = useLang()
  const copy = site[lang]
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div>
          <a className="wordmark" href={siteHref('/', lang)}>
            Dany Naser Addin
            <span className="brand-dot" />
          </a>
          <p>© {new Date().getFullYear()}</p>
          <AnalyticsPreferences />
        </div>
        <div className="footer-links">
          <a href={siteHref('/about/', lang)} lang="en">About me</a>
          <a href={personal.linkedin} target="_blank" rel="noopener noreferrer">
            <LinkedInIcon />
            LinkedIn
            <ArrowUpRight size={14} />
          </a>
          {resumes.map((resume) => (
            <div className="footer-resume" key={resume.lang}>
              <a
                href={resume.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackResume('cv_view', lang, resume.lang, 'footer')}
                onAuxClick={(event) => { if (event.button === 1) trackResume('cv_view', lang, resume.lang, 'footer') }}
              >
                CV {resume.lang.toUpperCase()}
                <ArrowUpRight size={14} />
              </a>
              <a
                href={resume.href}
                download
                onClick={() => trackResume('cv_download', lang, resume.lang, 'footer')}
                aria-label={`${copy.cvDownload} — ${resume.label}`}
              >
                {copy.cvDownload}
              </a>
            </div>
          ))}
          <a
            className="back-top icon-button"
            href="#hero"
            aria-label={copy.backTop}
          >
            <ArrowUp size={19} />
          </a>
        </div>
      </div>
    </footer>
  )
}
