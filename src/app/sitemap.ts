import {experiments} from '@/features/lab/registry'
import { site } from '@/lib/site'
import { routes } from '@/content/portfolio'
export default function sitemap() {
  return site ? [...routes,...experiments.map(e=>"/lab/"+e[0])].map(path=>({url:new URL(path, site).href})) : []
}
