'use client'
import { siteHref, useLang } from '@/lib/i18n'
import { personal } from '@/data/personal'
import { site } from '@/data/site'
import { ResumeButton } from '@/components/ui/Resume'
import './chrome.css'

export function Navbar({ freelance = false }: { freelance?: boolean }) {
  const { lang, setLang } = useLang()
  const french = lang === 'fr'
  return (
    <>
      <a className="skip-link" href="#main">{site[lang].skip}</a>
      <nav
        className="site-nav"
        aria-label={french ? 'Navigation principale' : 'Main navigation'}
      >
        <div className="nav-inner">
          <a
            className="wordmark"
            href={siteHref('/', lang)}
            aria-label={`${personal.name} — ${french ? 'Accueil' : 'Home'}`}
          >
            {personal.firstName}<span className="wordmark-rest"> {personal.lastName}</span>
          </a>
          <div className="nav-pages">
            <a href={freelance ? '#services' : siteHref('/#services', lang)}>
              Services
            </a>
            <a href={siteHref('/about/', lang)} aria-current={freelance ? undefined : 'page'}>
              {french ? 'Expérience' : 'Experience'}
            </a>
          </div>
          <div className="nav-controls">
            <div
              className="language-switch"
              role="group"
              aria-label={french ? 'Langue' : 'Language'}
            >
              {(['fr', 'en'] as const).map((value) => (
                <button
                  key={value}
                  type="button"
                  lang={value}
                  aria-pressed={lang === value}
                  aria-label={value === 'en' ? 'English' : 'Français'}
                  onClick={() => setLang(value)}
                >
                  {value.toUpperCase()}
                </button>
              ))}
            </div>
            {!freelance && <ResumeButton />}
          </div>
        </div>
      </nav>
    </>
  )
}
