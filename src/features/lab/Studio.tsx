'use client'
import {lazy,Suspense,useState,useEffect,useSyncExternalStore} from 'react'
import Link from 'next/link'
import {experiments,type Entry} from './registry'
const views={
  'decision-engine':lazy(()=>import('./Decision')),
  'network-explorer':lazy(()=>import('./Network')),
  'risk-simulator':lazy(()=>import('./Risk')),
  'algorithm-visualizer':lazy(()=>import('./ArrayView')),
  pathfinding:lazy(()=>import('./Path')),
  'scheduling-engine':lazy(()=>import('./Planner'))
}
const cues={
  'decision-engine':'Run twice. The first choice enters memory, so the next cycle skips it.',
  'network-explorer':'Filter by Priority. Resolve the Archive review to see its 25-point impact.',
  'risk-simulator':'Save Heavy rainfall as the baseline, then compare Normal conditions.',
  'algorithm-visualizer':'Try 3, 2, 1 in Bubble sort. Three swaps require six writes.',
  pathfinding:'Run Crossing with Breadth-first, then A*. Compare moves and cost.',
  'scheduling-engine':'Give Database lab 120 minutes. Its deadline rules it out.'
}
const subscribe=()=>()=>{}
export function Studio({slug,title}:{slug:Entry[0],title:string}){
  const ready=useSyncExternalStore(subscribe,()=>true,()=>false)
  const [wide,set]=useState(false)
  const [key,reset]=useState(0)
  const View=views[slug]
  const index=experiments.findIndex(e=>e[0]===slug)
  const next=experiments[(index+1)%experiments.length]!
  useEffect(()=>{
    if(!wide)return
    function escape(e:KeyboardEvent){if(e.key==='Escape')set(false)}
    document.addEventListener('keydown',escape)
    return ()=>document.removeEventListener('keydown',escape)
  },[wide])
  if(!ready)return <div style={{minHeight:540}}><noscript>Enable JavaScript to run this experiment. The technical notes below explain the model.</noscript></div>
  return <section className="lb-studio" data-wide={wide} aria-label={title+' controls'}>
    <div className="lb-tools">{wide?<h1><span>0{index+1} / </span>{title}</h1>:<span className="label">Local simulation</span>}
    <button onClick={()=>reset(k=>k+1)}>Reset</button>
    <button aria-pressed={wide} onClick={()=>{set(!wide);window.scrollTo(0,0)}}>{wide?'Exit presentation':'Presentation mode'}</button></div>
    {wide&&<div className="lb-cue"><p>{cues[slug]}</p><small>Esc to exit</small><Link prefetch={false} href={'/lab/'+next[0]}>Next · {next[1]} →</Link></div>}
    <Suspense fallback={<p role="status">Preparing controls…</p>}><View key={key}/></Suspense>
  </section>
}
