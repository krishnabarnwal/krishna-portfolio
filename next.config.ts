import type { NextConfig } from 'next'

const config: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  images: { formats: ['image/avif','image/webp'], remotePatterns: [] },
  async headers() {
    return [{source: '/:path*', headers: [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key:'X-Frame-Options',value:'DENY' },
      { key:'Permissions-Policy',value:'camera=(), microphone=(), geolocation=()' },
      ...(process.env.NODE_ENV==='production'?[{
        key:'Content-Security-Policy',
        value:"default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; worker-src 'self' blob:"
      }]:[]),
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' }
    ]}]
  }
}
export default config
