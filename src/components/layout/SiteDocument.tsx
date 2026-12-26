import '@/app/globals.css'
import { pageInfo, type SiteLanguage } from '@/lib/site-pages'
import type { Metadata } from 'next'
import { DM_Sans, Space_Grotesk } from 'next/font/google'
import { I18nProvider } from '@/lib/i18n'
import { personal } from '@/data/personal'

const display = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '700', '900'],
  display: 'swap',
  variable: '--font-display',
})
const body = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-body',
})
export function siteMetadata(lang: SiteLanguage, page: 'home' | 'about'): Metadata {
  const info = pageInfo(lang, page)
  return {
    metadataBase: new URL(personal.website),
    title: info.title, description: info.description,
    authors: [{ name: personal.name, url: personal.website }],
    creator: personal.name,
    alternates: { canonical: info.canonical, languages: info.languages },
    icons: { icon: '/favicon.png' },
    openGraph: {
      title: info.title, description: info.description, url: info.canonical,
      siteName: personal.name, type: 'website',
      locale: info.locale, alternateLocale: [info.alternateLocale], images: [info.image],
    },
    twitter: { card: 'summary_large_image', title: info.title, description: info.description, images: [info.image] },
  }
}

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: personal.name,
  url: personal.website,
  image: `${personal.website}/images/profile/dany.webp`,
  jobTitle: 'Engineering Team Lead',
  worksFor: { '@type': 'Organization', name: 'Ubisoft' },
  knowsAbout: [
    'Software Engineering',
    'Distributed Systems',
    'Agentic AI',
    'Technical Leadership',
  ],
  knowsLanguage: ['French', 'English'],
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'Polytechnique Montréal' },
    { '@type': 'CollegeOrUniversity', name: 'Polytechnique Grenoble - Esisar' },
  ],
  sameAs: [personal.linkedin],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Montréal',
    addressRegion: 'QC',
    addressCountry: 'CA',
  },
}

export function SiteDocument({
  children, lang,
}: {
  children: React.ReactNode
  lang: SiteLanguage
}) {
  return (
    <html lang={lang} className={`${display.variable} ${body.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <I18nProvider initialLang={lang}>{children}</I18nProvider>
      </body>
    </html>
  )
}
