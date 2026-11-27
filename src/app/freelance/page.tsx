import type { Metadata } from 'next'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Freelance } from './Freelance'
import './freelance.css'

const title = 'Custom internal tools for teams — Dany Naser Addin'
const description =
  'Dany Naser Addin builds custom internal tools for tracking requests and approvals. Try approving a purchase request, or describe a task your team needs help with.'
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
