import Image from 'next/image'
import {featured} from '@/content/home'
import {ActionLink} from '@/ui/Actions'
import {SectionHeading,Tags,Status} from '@/ui/Content'
import {Diagram} from './Diagram'

export function Showcase(){
  return <section id="work">
    <SectionHeading title="Selected work" aside={<ActionLink href="/work">All projects</ActionLink>}/>
    {featured.map((p,i)=><article key={p.slug} id={p.slug} className="story">
      <div className="storyTitle">
        <p className="label">0{i+1} &nbsp; / &nbsp; {p.field}</p>
        <h3>{p.name}</h3>
        <Status>{p.status}</Status>
      </div>
      <figure>
        <div className="scene">{p.shot?
          <Image src={'/projects/'+p.shot+'-demo.jpg'} width={1280} height={720} sizes="(max-width: 959px) 90vw, (max-width: 1480px) 49vw, 720px" alt={i===0?'SentinelX Security Command Center showing simulated assets and findings':'Autora overview in the connecting state'}/>:
          <Diagram terrain={p.slug==='bhumi-raksha'}/>}</div>
        <figcaption>{p.caption}</figcaption>
      </figure>
      <div className="storyCopy">
        <p>{p.question}</p><p>{p.answer}</p>
        {p.slug==='autora'&&<p className="record">Previously recorded · 198 autonomous cycles, 1,584+ topics discovered and 197 decisions stored.</p>}
        {p.slug==='studentos'&&<p className="label">Planned stack</p>}
        <Tags items={p.stack}/>
        <div className="links">
          <ActionLink href={'/work/'+p.slug}>{p.slug==='studentos'?'Case study · In progress':'Case study'}</ActionLink>
          {p.demo&&<ActionLink href={p.demo.href}>{p.demo.label}</ActionLink>}
          {p.source&&<ActionLink href={p.source}>GitHub</ActionLink>}
        </div>
      </div>
    </article>)}
  </section>
}
