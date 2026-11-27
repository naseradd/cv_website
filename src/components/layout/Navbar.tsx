'use client'
import { siteHref, useLang } from '@/lib/i18n'
import { site } from '@/data/site'
import { ResumeButton } from '@/components/ui/Resume'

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
            aria-label={french ? 'Dany Naser Addin — Accueil' : 'Dany Naser Addin — Home'}
          >
            Dany<span className="wordmark-rest"> Naser Addin</span>
            <span className="brand-dot" />
          </a>
          <div className="nav-pages">
            <a href={siteHref('/', lang)} aria-current={freelance ? 'page' : undefined}>
              {french ? 'Services freelance' : 'Freelance services'}
            </a>
            <a href={siteHref('/about/', lang)} aria-current={freelance ? undefined : 'page'} lang="en">
              About me
            </a>
          </div>
          <div className="nav-controls">
            <div
              className="language-switch"
              role="group"
              aria-label={french ? 'Langue' : 'Language'}
            >
              {(['en', 'fr'] as const).map((value) => (
                <button
                  key={value}
                  aria-pressed={lang === value}
                  aria-label={value === 'en' ? 'English' : 'Français'}
                  onClick={() => setLang(value)}
                >
                  {value.toUpperCase()}
                </button>
              ))}
            </div>
            <ResumeButton />
          </div>
        </div>
      </nav>
    </>
  )
}
