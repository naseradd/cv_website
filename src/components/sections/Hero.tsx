'use client'

import Image from 'next/image'
import { ArrowUpRight, FileText } from 'lucide-react'
import { personal } from '@/data/personal'
import { resumes, site } from '@/data/site'
import { trackResume } from '@/lib/analytics'
import { useLang } from '@/lib/i18n'
import { LinkedInProfileLink } from '@/components/ui/LinkedInProfileLink'

export function Hero() {
  const { lang } = useLang()
  const copy = site[lang]
  const resume = resumes.find(item => item.lang === lang)!
  return (
    <section id="hero" className="profile-header split-view" aria-labelledby="profile-name">
      <div className="introduction">
        <Image className="portrait" src="/images/profile/dany-stairs.webp" alt="" width={216} height={240} priority />
        <h1 id="profile-name">{personal.name}</h1>
        <p className="profession">
          {copy.heroRole}<br />{copy.proof[0][1]}
        </p>
        <p className="profile-copy">{copy.teamIntro}</p>
        <LinkedInProfileLink />
      </div>
      <div className="path-list">
        {copy.profilePaths.map(({ id, label, title }) => (
          <a key={id} href={'#' + id}>
            <span className="path-label">{label}</span>
            <strong>{title}</strong>
            <ArrowUpRight aria-hidden="true" />
          </a>
        ))}
        <a
          className="profile-resume"
          href={resume.href}
          hrefLang={lang}
          type="application/pdf"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackResume('cv_view', lang, lang, 'hero')}
          onAuxClick={event => {
            if (event.button === 1) trackResume('cv_view', lang, lang, 'hero')
          }}
        >
          <span className="path-label">PDF · {resume.label}</span>
          <strong>{lang === 'fr' ? 'Consulter mon CV' : 'View my résumé'}</strong>
          <FileText aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
