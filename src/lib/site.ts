const origin = process.env.SITE_URL?.trim()
function parseOrigin(value:string) {
  const url = new URL(value)
  if (url.protocol !== 'https:' || url.username || url.password || url.pathname !== '/' || url.search || url.hash)
    throw new Error('SITE_URL must be a public HTTPS origin without a path')
  return url
}
export const site = origin && process.env.NODE_ENV==='production' && (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production') ? parseOrigin(origin) : undefined
