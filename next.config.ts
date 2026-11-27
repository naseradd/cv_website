import type { NextConfig } from 'next'

const receiver =
  process.env.NODE_ENV === 'development' && process.env.QUOTE_DEV_RECEIVER
const nextConfig: NextConfig = {
  ...(receiver
    ? {
        rewrites: async () => [{ source: '/api/quote', destination: receiver }],
      }
    : { output: 'export' as const }),
  trailingSlash: true,
  images: { unoptimized: true },
}

export default nextConfig
