import { siteMetadata } from '@/components/layout/SiteDocument'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Freelance } from '@/app/freelance/Freelance'
import '@/app/freelance/freelance.css'

export const metadata = siteMetadata('en', 'home')

export default function Home() {
  return (
    <div className="folio">
      <Navbar freelance />
      <Freelance />
      <Footer />
    </div>
  )
}
