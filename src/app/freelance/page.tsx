import type { Metadata } from 'next'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Freelance } from './Freelance'
import './freelance.css'

const title = 'Freelance internal tools & automation — Dany Naser Addin'
const description =
  'Internal tools and workflow automation for product and operations teams. Discuss your project in English or French.'
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/freelance/' },
  openGraph: { title, description, url: '/freelance/', images: ['/og.png'] },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og.png'],
  },
}

export default function FreelancePage() {
  return (
    <>
      <Navbar freelance />
      <Freelance />
      <Footer />
    </>
  )
}
