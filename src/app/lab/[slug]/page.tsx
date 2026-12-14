import {pageMeta} from '@/lib/meta'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import {experiments} from '@/features/lab/registry'
import {Studio} from '@/features/lab/Studio'
type Props={params:Promise<{slug:string}>}
export const generateStaticParams=()=>experiments.map(([slug])=>({slug}))
async function find({params}:Props){
  const {slug}=await params
  return experiments.find(x=>x[0]===slug)??notFound()
}
export async function generateMetadata(props:Props){
  const [slug,title,,description]=await find(props)
  return pageMeta('/lab/'+slug,title+' | Engineering Lab',description,'lab')
}
export default async function Experiment(props:Props){
  const entry=await find(props)
  const [slug,title,category,summary,project,related,technical]=entry
  const i=experiments.indexOf(entry)
  const next=experiments[(i+1)%experiments.length]!
  return <article data-id={i}>
    <header className="lb-head"><div className="lb-tools"><Link href="/lab">← Engineering Lab</Link><span className="label">0{i+1} / {category}</span></div>
      <h1>{title}</h1><p>{summary}</p>
    </header>
    <Studio slug={slug} title={title}/>
    <details className="lb-notes"><summary>How it works &amp; limitations</summary><p>{technical}</p></details>
    <nav className="lb-tools" aria-label="Experiment links"><Link href={'/work/'+related}>Related · {project}</Link><Link prefetch={false} href={'/lab/'+next[0]}>Next · {next[1]} →</Link></nav>
  </article>
}
