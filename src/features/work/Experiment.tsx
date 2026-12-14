'use client'
import {lazy,Suspense,useState,useSyncExternalStore} from 'react'
import s from './work.module.css'

const subscribe=()=>()=>{}
const Demo=lazy(()=>import('./Simulations'))
export function Experiment({slug}:{slug:string}){
  const ready=useSyncExternalStore(subscribe,()=>true,()=>false)
  const [opened,setOpened]=useState(false)
  return <div className={s.experiment}>
    <p className="label">Illustrative simulation · Local only</p>
    <button disabled={!ready} type="button" aria-expanded={opened} aria-controls="demo" onClick={()=>setOpened(!opened)}>{opened?'Close simulation':'Try simulation'}</button>
    <div id="demo">{opened&&<Suspense fallback={<p role="status">Loading controls…</p>}><Demo slug={slug}/></Suspense>}</div>
    <noscript>Interactive controls require JavaScript. The workflow above describes the process.</noscript>
  </div>
}
