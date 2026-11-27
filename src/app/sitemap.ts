import type { MetadataRoute } from 'next'
import { personal } from '@/data/personal'

export const dynamic = 'force-static'
export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/fr/', '/about/', '/fr/about/'].map(path => ({
    url: personal.website + path,
    changeFrequency: 'monthly',
    priority: path.includes('about') ? 0.9 : 1,
  }))
}
