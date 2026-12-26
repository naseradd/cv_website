export type SiteLanguage = 'fr' | 'en'
type Page = 'home' | 'about'

const descriptions = {
  fr: {
    home: [
      'Dany Naser Addin — Ingénieur informatique à Montréal',
      'Sites web, logiciels sur mesure, automatisation et accompagnement en IA. Consultez mon CV ou parlez-moi de votre projet.',
    ],
    about: [
      'Expérience et CV — Dany Naser Addin',
      'Mon travail sur Rainbow Six Siege chez Ubisoft Montréal, mes projets logiciels, ma formation et mon CV.',
    ],
  },
  en: {
    home: [
      'Dany Naser Addin — Computer Engineer in Montréal',
      'Custom websites, software, automation and AI training. Browse my CV or tell me about your project.',
    ],
    about: [
      'Experience and CV — Dany Naser Addin',
      'My work on Rainbow Six Siege at Ubisoft Montréal, my software projects, education and CV.',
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
