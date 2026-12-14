import {pageMeta} from '@/lib/meta'
import Link from 'next/link'
import {ArrowUpRight} from 'lucide-react'
import {experiments} from '@/features/lab/registry'

export const metadata=pageMeta('/lab','Engineering Lab','Explore six interactive experiments in decision making, network visualization, geographic risk, algorithms, pathfinding and scheduling.','lab')
function Field(){
  return <svg className="lb-field" viewBox="0 0 560 400" aria-hidden="true">
    {Array.from({length:39},(_,i)=><ellipse key={i} transform={'rotate('+(i*3-50)+' 280 200)'} cx={280+i*1.1} cy={200-i*.7} rx={235-i*2.3} ry={74+i*.9} fill="none" stroke="currentColor" strokeWidth="1.15" opacity={.26+i*.016}/>)}
    <path d="M32 218H530M282 30V370" stroke="currentColor" opacity=".5" strokeDasharray="2 6"/>
    {[95,282,445].map(x=><circle key={x} cx={x} cy="218" r="5" fill="var(--teal)"/>)}
  </svg>
}
export default function Lab(){
  return <>
    <header className="lb-hero"><div><p className="label">KRISHNA. Engineering Lab</p>
      <h1>Change the inputs.<br/><span>Trace the decision.</span></h1>
      <p>Why skip a strong idea? When is a longer route cheaper? Run six experiments and follow the choices behind each result.</p></div><Field/></header>
    <div className="lb-tools"><span className="label">Experiment index / 06</span><small>Runs locally · No API keys</small></div>
    {experiments.map(([slug,title,category,summary,project,related],i)=><article key={slug} className="lb-entry" data-id={i}>
      <div className="label">0{i+1} / {category}</div>
      <div><h2><Link href={'/lab/'+slug} prefetch={false}>{title}<ArrowUpRight aria-hidden/></Link></h2><p>{summary}</p></div>
      <Link className="lb-related" href={'/work/'+related}>Related · {project}</Link>
    </article>)}
  </>
}
