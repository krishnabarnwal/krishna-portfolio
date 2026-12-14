import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { projects,type Project } from '@/content/portfolio'
import { Status, ImageFrame } from '@/ui/Content'

function Mark({slug}:{slug:string}){
  return <svg className="mark" data-kind={slug} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true">
    {slug==='sentinelx-ai'?<>
      <path d="M24 4 41 13V30L24 44 7 30V13ZM7 13 24 24 41 13M24 24V44"/>
      <path d="M16 18V13L24 9 32 13V18M15 24 24 30 33 24"/>
    </>:slug==='bhumi-raksha'?Array.from({length:5},(_,i)=><path key={i} transform={'translate(0 '+i*4+')'} d="M3 24 18 9 24 15 31 7 45 24"/>)
    :slug==='autora'?[0,60,120].map(n=><ellipse key={n} cx="24" cy="24" rx="20" ry="8" transform={'rotate('+n+' 24 24)'}/>)
    :<path d="m4 18 20-10 20 10-20 10ZM11 22v10l13 7 13-7V22"/>}
  </svg>
}
export function ProjectMeta({project}:{project:Project}){
  return <div className="metadata"><span>{project.category}</span><Status>{project.status}</Status></div>
}
export function ProjectPreview({project:p,index}:{project:Project,index:number}){
  return <Link className="project" href={'/work/'+p.slug}>
    <span className="label">{String(index+1).padStart(2,'0')}</span>
    <Mark slug={p.slug}/><span className="projectName">{p.name}</span>
    <ProjectMeta project={p}/><ArrowUpRight className="projectArrow" size={23}/>
    {p.image&&<ImageFrame image={p.image} caption={p.name}/>}
  </Link>
}
export function WorkIndex({limit}:{limit?:number}){
  return <ol className="workIndex">{projects.slice(0,limit).map((p,i)=><li key={p.slug}>
    <ProjectPreview project={p} index={i}/>
  </li>)}</ol>
}
