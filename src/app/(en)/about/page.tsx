import { siteMetadata } from '@/components/layout/SiteDocument'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Hero } from '@/components/sections/Hero'
import { TechnicalSkills } from '@/components/sections/TechnicalSkills'
import {
  AgenticAI,
  SelectedWork,
  Career,
  AboutAndEducation,
  OfflineResumeLinks,
} from '@/components/sections/Portfolio'

export const metadata = siteMetadata('en', 'about')

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main id="main" className="profile shell" tabIndex={-1}>
        <Hero />
        <Career />
        <AboutAndEducation />
        <TechnicalSkills />
        <AgenticAI />
        <OfflineResumeLinks />
        <SelectedWork />
      </main>
      <Footer />
    </>
  )
}
