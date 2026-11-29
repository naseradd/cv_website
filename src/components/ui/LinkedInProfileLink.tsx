'use client'

import { ArrowUpRight } from 'lucide-react'
import { personal } from '@/data/personal'
import { site } from '@/data/site'
import { useLang } from '@/lib/i18n'
import { LinkedInIcon } from './LinkedInIcon'

export function LinkedInProfileLink() {
  const { lang } = useLang()
  return (
    <a
      className="linkedin-profile-link"
      href={personal.linkedin}
      target="_blank"
      rel="noopener noreferrer"
    >
      <LinkedInIcon />
      <span>{site[lang].linkedinProfileCta}</span>
      <ArrowUpRight size={18} aria-hidden="true" />
    </a>
  )
}
