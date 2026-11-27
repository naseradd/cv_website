export type SiteLanguage = 'fr' | 'en'
type Page = 'home' | 'about'

const descriptions = {
  fr: {
    home: [
      'Dany Naser Addin — Développeur indépendant à Montréal',
      'Renfort full-stack et architecture, outils internes sur mesure et agents IA reliés à vos logiciels. Découvrez mes réalisations et demandez une soumission.',
    ],
    about: [
      'À propos de Dany Naser Addin',
      'Mon travail sur Rainbow Six Siege chez Ubisoft Montréal, mes projets logiciels, ma formation et mon CV.',
    ],
  },
  en: {
    home: [
      'Dany Naser Addin — Freelance software developer in Montréal',
      'Full-stack development and architecture, custom internal tools and AI agents connected to your software. See my work or request a quote.',
    ],
    about: [
      'About me — Dany Naser Addin',
      'My work on Rainbow Six Siege at Ubisoft Montréal, my software projects, education and résumé.',
    ],
  },
}

export function pageInfo(lang: SiteLanguage, page: Page) {
  const path = page === 'about' ? '/about/' : '/'
  const [title, description] = descriptions[lang][page]
  return {
    title, description,
    canonical: lang === 'fr' ? '/fr' + path : path,
    languages: { 'en-CA': path, 'fr-CA': '/fr' + path },
    locale: lang === 'fr' ? 'fr_CA' : 'en_CA',
    alternateLocale: lang === 'fr' ? 'en_CA' : 'fr_CA',
    image: lang === 'fr' ? '/og-fr.png' : '/og.png',
  }
}

// The English parameter also preserves a deliberate choice on French browsers.
export function siteHref(path: string, lang: SiteLanguage) {
  const [pathname, hash] = path.split('#')
  return (lang === 'fr' ? '/fr' + pathname : pathname + '?lang=en') + (hash ? '#' + hash : '')
}
