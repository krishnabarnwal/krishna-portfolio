'use client'
import { useState } from 'react'
import { CircleHelp } from 'lucide-react'
import { projects,experience,profile } from '@/content/portfolio'
import { setTheme } from '@/features/shell/Controls'
import { ProjectPreview } from '@/features/work/Index'
import { Button,ActionLink,ContactLink } from '@/ui/Actions'
import { Toggle,Dialog,Filters,Tooltip,Reveal } from '@/ui/Interactive'
import { Bento,Divider,Editorial,EmptyState,ErrorState,Eyebrow,ImageFrame,SectionHeading,Skeleton,Stat,Status,Tags,TimelineItem } from '@/ui/Content'
import { Contour } from '@/features/art/Contour'
import styles from './gallery.module.css'

const colors=['canvas','surface','raised','line','edge','ink','muted','accent','violet','blue','teal','danger']
export function Gallery(){
  const [filter,setFilter]=useState('All')
  const [tags,setTags]=useState(true)
  const [query,setQuery]=useState('')
  const [play,setPlay]=useState(0)
  const matches=projects.filter(p=>(filter==='All'||p.category===filter)&&p.name.toLowerCase().includes(query.toLowerCase()))
  return <div className={styles.gallery}>
    <Eyebrow>Krishna. / Development</Eyebrow>
    <h1>Design system</h1>
    <Editorial>Geist for headings, Inter for reading and Geist Mono for technical detail. Use the navigation above to compare light and dark.</Editorial>
    <div className={styles.row}>
      <Button onClick={()=>setTheme('dark')}>Dark</Button>
      <Button variant="secondary" onClick={()=>setTheme('light')}>Light</Button>
      <Button variant="outline" onClick={()=>setTheme('system')}>Use system</Button>
    </div>
    <Divider/><SectionHeading title="Color and spacing"/>
    <ul className={styles.swatches}>{colors.map(c=><li key={c}><div style={{background:'var(--'+c+')'}}/>{c}</li>)}</ul>
    <div className={styles.scale}>{[4,8,12,16,24,32,48,64].map((size,i)=><div key={size}><div style={{height:'var(--s'+(i+1)+')'}}/>{size}</div>)}</div>
    <Divider/><SectionHeading title="Actions and feedback" aside={<ActionLink href="/work">All projects</ActionLink>}/>
    <div className={styles.row}>
      <Dialog trigger="Open dialog" title="Project details"><Editorial>Use Escape or the close button to return.</Editorial></Dialog>
      <Button loading>Loading</Button><Button disabled>Unavailable</Button>
      <Tooltip label="About controls" tip="Press Escape to dismiss"><CircleHelp size={18}/></Tooltip>
    </div>
    <Bento>
      <div><h3>Loading</h3><Skeleton/></div>
      <div><h3>Empty</h3><EmptyState>No matching projects.</EmptyState></div>
      <div><h3>Error example</h3><ErrorState>Couldn’t load this preview.</ErrorState></div>
    </Bento>
    <Divider/><SectionHeading title="Project previews"/>
    <Filters label="Project category" items={['All',...new Set(projects.map(p=>p.category))]} value={filter} onChange={setFilter}/>
    <div className={styles.row}>
      <label>Search projects<input type="search" value={query} onChange={e=>setQuery(e.target.value)}/></label>
      <Toggle label="Show technologies" active={tags} onChange={setTags}/>
    </div>
    <div aria-live="polite">{matches.length===0&&<EmptyState>No matching projects.</EmptyState>}
      {matches.map(p=><div className={styles.result} key={p.slug}><ProjectPreview project={p} index={projects.indexOf(p)}/>{tags&&<Tags items={p.stack}/>}</div>)}
    </div>
    <Divider/><SectionHeading title="Profile and motion" aside={<Button onClick={()=>setPlay(play+1)}>Replay reveal</Button>}/>
    <Bento key={play}>
      <Reveal><Stat value="9.05 / 10" label="First-year YGPA"/></Reveal>
      <Reveal order={1}><ul><TimelineItem>{experience[0]}</TimelineItem></ul></Reveal>
      <Reveal order={2}><Status>In active development</Status><ContactLink email={profile.email}/></Reveal>
    </Bento>
    <ImageFrame caption="Contour study · Static SVG"><Contour/></ImageFrame>
  </div>
}
