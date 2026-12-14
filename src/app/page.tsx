import {pageMeta} from '@/lib/meta'
import {ArrowDown,Layers,Database,Workflow,MapPinned} from 'lucide-react'
import {profile} from '@/content/portfolio'
import {domains,milestones,current} from '@/content/home'
import Portrait from '@/features/art/Portrait'
import s from '@/features/art/Portrait.module.css'
import Image from 'next/image'
import {Socials} from '@/features/shell/Footer'
import {Showcase} from '@/features/home/Showcase'
import {Lab} from '@/features/home/Lab'
import {ActionLink,ContactLink} from '@/ui/Actions'
import {Eyebrow} from '@/ui/Content'
import './home.css'

export const metadata=pageMeta('/',profile.role,profile.name+' studies computer science at '+profile.college+' and builds AI, security and geospatial applications. Seeking a '+profile.target+' role.')

const icons=[Layers,Workflow,Database,MapPinned]
export default function Home(){
  return <>
    <section className="hero">
      <div className="statement">
        <p className="identity">{profile.name}</p>
        <Eyebrow>{profile.role.split(' | ')[0]} <span>|</span> {profile.role.split(' | ')[1]}</Eyebrow>
        <h1>I build tools<br/>that help people<br/><span>make decisions.</span></h1>
        <p className="intro">I turn network data into security dashboards and rainfall scenarios into landslide risk maps.</p>
        <div className="actions">
          <ActionLink variant="primary" href="#work" arrow={false}>View My Work <ArrowDown size={17}/></ActionLink>
          <ActionLink variant="outline" href="/resume">Résumé</ActionLink>
        </div>
        <Socials/>
      </div>
      <Portrait/>
    </section>
    <dl className="proof">
      <div><dt>First-year YGPA</dt><dd>{profile.ygpa} / 10</dd></div>
      <div><dt>Full-stack internship</dt><dd>{profile.internship.employer}</dd></div>
      <div><dt>Featured projects</dt><dd>04</dd></div>
    </dl>
    <Showcase/>
    <section className="spread">
      <div><h2>What I build.</h2><Image src="/portraits/technical.webp" className={s.tech} sizes="(max-width:767px) 92vw, 480px" width={1140} height={642} alt="Krishna surrounded by code, cloud, AI and security symbols"/></div>
      <ul>{domains.map(([title,body],i)=>{
        const Icon=icons[i]!
        return <li key={title}><Icon aria-hidden size={23}/><h3>{title}</h3><p>{body}</p></li>
      })}</ul>
    </section>
    <section className="spread laboratory">
      <div><Eyebrow>Experiment 01</Eyebrow><h2>Engineering Lab</h2>
        <p>Try a simplified version of Autora’s editorial decision. Watch what happens when the strongest idea has already been covered.</p>
        <ActionLink href="/lab">Explore all six experiments</ActionLink>
      </div>
      <noscript>Enable JavaScript to change the simulation. The default decision is shown below.</noscript>
      <Lab/>
    </section>
    <section className="spread">
      <div><h2>My journey.</h2><ActionLink href="/experience">Experience &amp; education</ActionLink></div>
      <ol className="milestones">{milestones.map(([date,title,body])=><li key={title}>
        <span className="label">{date}</span><h3>{title}</h3><p>{body}</p>
      </li>)}</ol>
    </section>
    <section className="now"><Eyebrow>Currently building</Eyebrow>
      <h2><ActionLink href={'/work/'+current.slug}>{current.title}</ActionLink></h2>
      <p>{current.note}</p>
    </section>
    <section className="spread biography">
      <div><Eyebrow>About me</Eyebrow><h2>{profile.name}</h2><Image src="/portraits/about.webp" width={1122} height={941} sizes="(max-width:767px) 92vw, 480px" className={s.about} alt="Krishna Kumar Barnwal in a navy blazer"/></div>
      <div><p>I study Computer Science and Engineering at {profile.college} in Ghaziabad. I’m drawn to the moment when someone has to act on what they see on a screen.</p>
      <p>In SentinelX AI, that means connecting a finding to a device. In my design work with ACES, it starts with deciding what someone should notice first.</p>
      <ActionLink href="/about">More about me</ActionLink></div>
    </section>
    <section className="closing">
      <h2>Let’s build something<br/><span>meaningful.</span></h2>
      <ContactLink email={profile.email}/>
      <div className="links"><Socials/><ActionLink href="/resume">Résumé</ActionLink></div>
    </section>
  </>
}
