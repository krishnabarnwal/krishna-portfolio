import { site } from '@/lib/site'
export default function robots() {
  return site ? {rules:{userAgent:'*',allow:'/'},sitemap:new URL('/sitemap.xml',site).href} : {rules:{userAgent:'*',disallow:'/'}}
}
