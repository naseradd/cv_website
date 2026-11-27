import type { MetadataRoute } from 'next'
export const dynamic = 'force-static'
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://www.dany-naser.com/',
      changeFrequency: 'monthly',
      priority: 1,
    },
    { url: 'https://www.dany-naser.com/freelance/', changeFrequency: 'monthly', priority: 0.9 },
  ]
}
