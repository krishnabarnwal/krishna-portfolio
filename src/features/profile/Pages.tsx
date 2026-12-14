import Image from 'next/image'
import Link from 'next/link'
import {ArrowUpRight} from 'lucide-react'
import {profile as p} from '@/content/portfolio'
import {capabilities,workflow,practice,resumeProjects,approvedArt} from '@/content/profile'
import {ActionLink} from '@/ui/Actions'
import {Tools} from './Tools'
import s from './profile.module.css'

function Orbit(){
  return <svg className={s.orbit} viewBox="0 0 600 500" aria-hidden="true">
    <g transform="rotate(-28 300 250)" stroke="currentColor" fill="none">
      {Array.from({length:18},(_,i)=><ellipse key={i} cx="300" cy="250" rx={306-i*5} ry={163-i*6} opacity={.12+i*.017}/>)}
      <ellipse cx="300" cy="250" rx="318" ry="92"/>
      <circle cx="300" cy="158" r="6" fill="var(--teal)"/><circle cx="490.8" cy="323.6" r="5" fill="var(--ink)"/>
    </g>
  </svg>
}
function Gallery(){
  if(!approvedArt.length)return null
  return <div className={s.gallery}>{approvedArt.map(({caption,...img})=><figure key={img.src}>
    <Image {...img} alt={img.alt} sizes="(max-width:760px) 90vw, 35vw" loading="lazy"/><figcaption>{caption}</figcaption>
  </figure>)}</div>
}
function Scores(){
  return <dl className={s.scores}>{[p.ygpa,...p.semesters].map((n,i)=><div key={i}>
    <dt>{['First-year YGPA','Semester I SGPA','Semester II SGPA'][i]}</dt><dd>{n}<small> / 10</small></dd>
  </div>)}</dl>
}
function Profiles(){
  return <div className={s.links}>{Object.entries(p.links).map(([name,url])=><a href={url} key={name}>{name}<ArrowUpRight aria-hidden size={18}/></a>)}</div>
}
function ProjectReference({slug,name}:{slug:string,name:string}){
  return <><Link href={'/work/'+slug}>{name}</Link><strong className={s.printName}>{name}</strong></>
}
function Events(){
  return <ul className={s.events}>{p.events.map(([name,status,slug])=><li key={name}>
    <strong>{name}</strong> <span>{status}</span> {slug&&<ProjectReference slug={slug} name={resumeProjects.find(item=>item.slug===slug)?.name??slug}/>}
  </li>)}</ul>
}
function CodingRecord(){return <p>LeetCode · {p.leetCode.solved} solved (self-reported, {p.leetCode.date})<br/>CodeChef · {p.codeChef.solved} solved · Rating {p.codeChef.rating} ({p.codeChef.date})</p>}
const job=p.internship
export function About(){
  return <article className={s.page}>
    <header className={s.about}>
      <div><p className="label">{p.name}</p>
        <h1>Curiosity drives me. <span>Engineering gives it direction.</span></h1>
        <p className={s.role}>{p.role}</p><p>Seeking a {p.target} role.</p>
        <p>I study Computer Science and Engineering at {p.college} in Ghaziabad. When I design an interface, I ask what someone needs to decide the moment they open it.</p>
        <ActionLink href="/experience">My journey</ActionLink>
      </div>
      <figure><Image src="/portraits/about.webp" width={1122} height={941} sizes="(max-width:760px) 90vw, 44vw" alt={p.name+' in a navy blazer'} loading="eager" fetchPriority="high"/>
        <figcaption>CSE / {p.period} <span>{p.city}</span></figcaption>
      </figure>
    </header>
    <section className={s.split}><h2>From a map<br/>to a decision.</h2><div>
      <p>For Smart India Hackathon, I led BUGS SLAYER and helped build <Link href="/work/bhumi-raksha">Bhumi-Raksha AI</Link>. A change in color on the map shows where the risk shifted. Showing how rainfall and slope contributed to the score helps explain why.</p>
      <p>That same question takes different forms in my other projects. Which device deserves a closer look in SentinelX AI? When should Autora skip a topic it has already covered?</p>
    </div></section>
    <section className={s.split}><div><p className="label">Engineering index</p><h2>Skills in use.</h2>
      <Image className={s.tech} src="/portraits/technical.webp" width={1140} height={642} sizes="(max-width:760px) 90vw, 30vw" alt="Krishna framed by programming, AI and cloud symbols"/>
    </div><div>{capabilities.map(([title,stack,name,href])=><div className={s.skill} key={title}>
      <h3>{title}</h3><p>{stack}</p><ActionLink href={href}>{name}</ActionLink>
    </div>)}<h3>Development workflow</h3><p>{workflow}</p></div></section>
    <section className={s.split}><div><p className="label">ACES / Graphic Design Team</p><h2>What catches<br/>your eye first?</h2></div>
      <div><p>In a poster, the title has a few seconds to earn a closer look. In a dashboard, an important finding can disappear among a dozen equally bright numbers. My work with the ACES Graphic Design Team gives me another way to practice that choice of emphasis.</p><Gallery/></div>
    </section>
    <section className={s.split}><h2>What I’m learning.</h2><div><p>{practice}</p><p>In <Link href="/work/studentos">StudentOS-AI</Link>, I’m exploring a scheduling problem I can relate to. How do you fit interview practice into a week of classes and deadlines?</p>
      <p>I want to work as a full-stack developer building AI tools whose decisions people can inspect and question.</p>
      <div className={s.record}><CodingRecord/></div><Profiles/>
    </div></section>
  </article>
}

export function Experience(){
  return <article className={s.page}>
    <header className={s.lead}><p className="label">{p.name} / Experience</p>
      <h1>From coursework<br/><span>to team projects.</span></h1>
      <ActionLink href="/resume">View résumé</ActionLink>
    </header>
    <ol className={s.timeline}>
      <li><div className="label">{p.period}</div><div><h2>{p.college}</h2><p>{p.degree}<br/>Ghaziabad, Uttar Pradesh, India</p><Scores/></div></li>
      <li><div className="label">2026 / Leadership</div><div><h2>{p.leadership}</h2>
        <p>At the college stage of Smart India Hackathon 2026, I led our team and helped develop a landslide risk prototype for problem statement SIH26001. Our map connects simulated rainfall scenarios to an explanation of the risk score.</p>
        <ActionLink href="/work/bhumi-raksha">Explore Bhumi-Raksha AI</ActionLink></div></li>
      <li><div className="label">Started {job.start}</div><div><h2>{job.role}</h2><p>{job.employer} · {job.status}</p></div></li>
    </ol>
    <section className={s.split}><h2>Hackathons.</h2><Events/></section>
    <section className={s.split}><h2>Campus life.</h2><div>{p.communities.map(item=><p key={item}>{item}</p>)}<ActionLink href="/about">Engineering and design</ActionLink></div></section>
    <section className={s.split}><h2>Course certificates.</h2><p>{p.courses}</p></section>
  </article>
}

export function Resume(){
  return <article data-resume="" className={s.resume}>
    <header><p className="label">Résumé</p><h1>{p.name}</h1><p className={s.role}>{p.role}</p><p>Target role · {p.target}</p>
      <p>{p.city} · <a href={'mailto:'+p.email}>{p.email}</a></p><Profiles/><Tools email={p.email} print/></header>
    <section><h2>Education</h2><div><strong>{p.college} · {p.period}</strong><p>{p.degree}</p>
      <p>First-year YGPA {p.ygpa}/10 · Semester I SGPA {p.semesters[0]} · Semester II SGPA {p.semesters[1]}</p></div></section>
    <section><h2>Experience</h2><div><strong>{job.role}</strong><p>{job.employer} · Started {job.start} · {job.status}</p></div></section>
    <section><h2>Projects</h2><div>{resumeProjects.map(item=><p key={item.slug}><ProjectReference slug={item.slug} name={item.name}/> — {item.detail}</p>)}</div></section>
    <section><h2>Technical skills</h2><div><p>React, Next.js, TypeScript, JavaScript, Python, Node.js, Express, FastAPI, Gemini API, MongoDB, PostgreSQL, PostGIS and MapLibre GL JS</p><p>{workflow}</p><p>C++ · Data structures and algorithms practice</p></div></section>
    <section><h2>Leadership &amp; campus</h2><div><strong>{p.leadership}</strong><p>Led the college-level SIH team and contributed to Bhumi-Raksha AI.</p><p>{p.communities.join(' / ')}</p></div></section>
    <section><h2>Hackathons</h2><Events/></section>
    <section><h2>Problem solving</h2><CodingRecord/></section>
    <section><h2>Course certificates</h2><p>{p.courses}</p></section>
  </article>
}

export function Contact(){
  return <article className={s.page}>
    <header className={s.contact}><Orbit/><div>
      <p className="label">{p.name} / {p.city}</p>
      <h1>Good ideas<br/>deserve to<br/><span>be built.</span></h1>
      <p>Have an engineering role in mind or a project you’d like to discuss? Tell me what you’re building and where you could use a hand.</p>
      <a className={s.mail} href={'mailto:'+p.email}>{p.email} <ArrowUpRight aria-hidden/></a>
      <Tools email={p.email}/>
    </div></header>
    <section className={s.split}><h2>Find me online.</h2><div><Profiles/><ActionLink href="/resume">View résumé</ActionLink></div></section>
  </article>
}
