import {useState} from 'react'
import s from './work.module.css'

import {assets,evaluate,weighted} from '@/features/lab/models'
function Network(){
  const [index,setIndex]=useState(0)
  const asset=assets[index]!
  return <>
    <h3>Explore a fictional network</h3>
    <p>Choose an asset to inspect its example service and review note. All connections and findings are simulated.</p>
    <div className={s.network}>
      <svg aria-hidden="true" viewBox="0 0 300 62" fill="none" stroke="currentColor">
        <path d="M50 62V42L150 10 250 42V62M150 10V62" opacity=".5"/>
        <path d={'M150 10L'+(50+index*100)+' 42V62'} strokeWidth="2"/>
        <circle cx="150" cy="10" r="6" fill="currentColor"/>
      </svg>
      {assets.map(([name],i)=><button key={name} aria-pressed={index===i} onClick={()=>setIndex(i)}>{name}</button>)}
    </div>
    <output><b>{asset[1]}</b> · {asset[2]}<br/>{asset[3]}</output>
  </>
}
function Editor(){
  const [threshold,setThreshold]=useState(80)
  const [memory,setMemory]=useState<string[]>(['API design'])
  const [last,setLast]=useState('')
  const {winner,rows}=evaluate(threshold,memory)
  return <>
    <h3>Run an editorial cycle</h3>
    <p>This example ranks three invented topics by score. Autora uses a model for evaluation. Nothing is published outside this page.</p>
    <label>Minimum score · {threshold}<input type="range" min="60" max="100" value={threshold} onChange={e=>setThreshold(+e.target.value)}/></label>
    {rows.map(({title:topic,score})=><p key={topic}>{topic} · {score} · {memory.includes(topic)?'Covered':score<threshold?'Below threshold':'Eligible'}</p>)}
    <output>{last&&<span>{last}<br/></span>}Next decision · {winner?'Publish '+winner.title:'Skip this cycle'}</output>
    <button onClick={()=>{
      if(winner)setMemory([...memory,winner.title])
      setLast(winner?'Added to simulated memory · '+winner.title:'Skipped · Memory unchanged')
    }}>Run cycle</button>
    <button onClick={()=>{setMemory(['API design']);setThreshold(80);setLast('')}}>Reset</button>
  </>
}
function Rain(){
  const [rain,setRain]=useState(40)
  const [slope,setSlope]=useState(30)
  const score=weighted([rain,slope],[60,40])
  return <>
    <h3>Change the terrain scenario</h3>
    <p>Two invented indices from 0 to 100 illustrate weighting. The prototype has six factors. This example cannot forecast landslides or issue warnings.</p>
    <label>Rainfall index · {rain}<input type="range" value={rain} onChange={e=>setRain(+e.target.value)}/></label>
    <label>Slope index · {slope}<input type="range" value={slope} onChange={e=>setSlope(+e.target.value)}/></label>
    <output>Illustrative score · {score} / 100<br/>60% rainfall + 40% slope</output>
    <meter min="0" max="100" value={score} aria-label="Illustrative score"/>
  </>
}
export default function Simulations({slug}:{slug:string}){
  return slug==='sentinelx-ai'?<Network/>:slug==='autora'?<Editor/>:<Rain/>
}
