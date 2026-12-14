'use client'
import {useState,useSyncExternalStore} from 'react'
import {Button} from '@/ui/Actions'

import {evaluate} from '@/features/lab/models'
const subscribe=()=>()=>{}
export function Lab(){
  const ready=useSyncExternalStore(subscribe,()=>true,()=>false)
  const [threshold,setThreshold]=useState(80)
  const [memory,setMemory]=useState(true)
  const {rows:topics,winner}=evaluate(threshold,memory?['API design']:[])
  return <div className="experiment">
    <p className="label">Autora / Simulated data</p>
    <h3>Which idea gets published?</h3>
    <p>Raise the minimum score or let a previous topic compete again. The highest eligible score wins.</p>
    <ol>{topics.map(t=><li key={t.title} data-winner={t===winner}>
      <span>{t.title}{t.title==='API design'?' · repeat':''}</span>
      <svg aria-hidden="true" viewBox="0 0 100 10" preserveAspectRatio="none">
        <path d="M0 5H100" stroke="var(--line)" strokeWidth="3"/>
        <path d={'M0 5H'+t.score} stroke="currentColor" strokeWidth="3"/>
        <path d={'M'+threshold+' 0v10'} stroke="var(--ink)"/>
      </svg>
      <span>{t.score}</span>
    </li>)}</ol>
    <fieldset disabled={!ready} className="labControls">
      <label>Minimum score · {threshold}<input type="range" min="60" max="100" value={threshold} onChange={e=>setThreshold(+e.target.value)}/></label>
      <label><input type="checkbox" checked={memory} onChange={e=>setMemory(e.target.checked)}/> Skip repeats</label>
    </fieldset>
    <div className="result"><output>{winner?'Publish → '+winner.title:'Hold → No qualifying topic'}</output>
      <Button disabled={!ready} variant="text" onClick={()=>{setThreshold(80);setMemory(true)}}>Reset</Button>
    </div>
  </div>
}
