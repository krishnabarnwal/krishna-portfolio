import Link from 'next/link'
import Image from 'next/image'
import {ArrowLeft,ArrowRight} from 'lucide-react'
import {cases,type CaseRecord} from '@/content/cases'
import {Tags,Status} from '@/ui/Content'
import {ActionLink} from '@/ui/Actions'
import {Diagram} from '@/features/home/Diagram'
import {Experiment} from './Experiment'
import {Gallery} from './Gallery'
import s from './work.module.css'

function Actions({item,listing=false}:{item:CaseRecord,listing?:boolean}){
  return <div className={s.actions}>
    {listing&&<ActionLink href={'/work/'+item.slug}>{item.planned?'Read project brief':'Read case study'}</ActionLink>}
    {item.demo&&<ActionLink href={item.demo.href}>{item.demo.label}</ActionLink>}
    {item.source&&<ActionLink href={item.source}>GitHub</ActionLink>}
  </div>
}
function Media({item,listing=false}:{item:CaseRecord,listing?:boolean}){
  const shot=item.shots[0]
  if(!listing&&shot)return <Gallery shots={item.shots} name={item.name}/>
  return <figure>
    <div className={s.frame}>
      {shot?<Image src={'/projects/'+shot.file} width={shot.file.endsWith('webp')?1010:1280} height={shot.file.endsWith('webp')?554:720} sizes="(max-width: 900px) 90vw, 650px" loading={item.slug==='sentinelx-ai'?'eager':'lazy'} alt={shot.alt}/>:<Diagram terrain={item.slug==='bhumi-raksha'}/>}
    </div>
    <figcaption>{shot?.caption??item.caption}</figcaption>
  </figure>
}
export function Collection(){
  return <section className={s.wrap}>
    <header className={s.index}>
      <div><p className="label">Engineering portfolio / 01 — 04</p><h1>Work</h1></div>
      <p>Which device needs attention? Which idea deserves a post? Four projects, each built around a decision.</p>
    </header>
    {cases.map((p,i)=><article className={s.entry} key={p.slug} data-work={p.slug}>
      <div>
        <p className="label">0{i+1} / {p.field}</p>
        <h2><Link href={'/work/'+p.slug}>{p.name}</Link></h2>
        <Status>{p.status}</Status>
        <h3>{p.question}</h3><p>{p.answer}</p>
        {p.planned&&<p>Planned stack</p>}<Tags items={p.tools}/>
        <Actions item={p} listing/>
      </div>
      <Media item={p} listing/>
    </article>)}
  </section>
}

const paths:Record<string,string[]>={
  'sentinelx-ai':['React console','FastAPI','MongoDB','Report view'],
  autora:['Worker','Topic memory','Gemini','Publisher','Dashboard'],
  'bhumi-raksha':['PostGIS','FastAPI','Risk score','MapLibre'],
  studentos:['React','Node.js','Prisma','PostgreSQL']
}

export function Study({item:p}:{item:CaseRecord}){
  const i=cases.indexOf(p)
  const prev=cases[(i+cases.length-1)%cases.length]!
  const next=cases[(i+1)%cases.length]!
  return <article className={s.wrap} data-work={p.slug}>
    <div className={s.top}><Link href="/work"><ArrowLeft size={17}/> All projects</Link><span>0{i+1} / 04</span></div>
    <header className={s.head}>
      <div><p className="label">{p.field}</p><h1>{p.name}</h1><Status>{p.status}</Status></div>
      <div><h2>{p.title}</h2>{p.role&&<p>{p.role}</p>}<Actions item={p}/></div>
    </header>
    <Media item={p}/>
    <div className={s.body}>
      <aside><p className="label">{p.planned?'Proposed stack':'Technology'}</p><Tags items={p.tools}/>
        <nav aria-label="On this page"><a href="#system">01 / {p.planned?'Design':'Architecture'}</a>{!p.planned&&<a href="#experiment">02 / Simulation</a>}<a href="#tradeoffs">{p.planned?'02':'03'} / Trade-offs</a></nav>
      </aside>
      <div>
        <section><h2>{p.question}</h2><p>{p.overview}</p>
        {p.slug==='autora'&&<div className={s.stats}><p>Previously recorded · Historical totals</p>
          <dl>{[['198','Cycles'],['1,584+','Topics found'],['197','Decisions stored']].map(([v,l])=><div key={l}><dt>{l}</dt><dd>{v}</dd></div>)}</dl></div>}
        </section>
        <section id="system"><p className="label">{p.evidence}</p><h2>{p.planned?'How a week could fit together':'How the system works'}</h2>
          <div className={s.pipeline} role="group" aria-label="Simplified data flow">
            {paths[p.slug]?.map((name,k)=><span key={name}>{k>0&&<ArrowRight size={16} aria-hidden/>}{name}</span>)}
          </div>
          <ol className={s.flow}>{p.flow.map(([label,body],j)=><li key={label}><span aria-hidden="true">0{j+1}</span><div><h3>{label}</h3><p>{body}</p></div></li>)}</ol>
        </section>
        {!p.planned&&<section id="experiment"><h2>Try the idea</h2><Experiment slug={p.slug}/></section>}
        <section id="tradeoffs"><h2>{p.planned?'Open design questions':'Engineering trade-offs'}</h2>
          {p.decisions.map(([title,text])=><div key={title}><h3>{title}</h3><p>{text}</p></div>)}
          <h3>Limits and next steps</h3><p>{p.limit}</p>
        </section>
      </div>
    </div>
    <nav className={s.next} aria-label="Adjacent projects">
      <Link href={'/work/'+prev.slug}><span><ArrowLeft size={16}/> Previous</span>{prev.name}</Link>
      <Link href={'/work/'+next.slug}><span>Next <ArrowRight size={16}/></span>{next.name}</Link>
    </nav>
  </article>
}
