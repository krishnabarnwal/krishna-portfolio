import {pageMeta} from '@/lib/meta'
import {Collection} from '@/features/work/Study'
export const metadata=pageMeta('/work','Selected engineering projects','Explore SentinelX AI, Autora, Bhumi-Raksha AI and StudentOS-AI through their architecture, interfaces and implementation decisions.','work')
export default function Work(){return <Collection/>}
