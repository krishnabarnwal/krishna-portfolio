'use client'
import {useEffect,useState} from 'react'

export function usePlayback(last:number){
  const [step,seek]=useState(0)
  const [playing,play]=useState(false)
  const [delay,speed]=useState(320)
  const running=playing&&step<last
  useEffect(()=>{
    if(!running)return
    const pause=()=>{if(document.hidden)play(false)}
    document.addEventListener('visibilitychange',pause)
    const timer=window.setTimeout(()=>{if(!document.hidden)seek(step+1);else play(false)},delay)
    return ()=>{clearTimeout(timer);document.removeEventListener('visibilitychange',pause)}
  },[step,delay,running])
  function reset(){play(false);seek(0)}
  const controls=<div className="lb-play">
    <button className="lb-go" onClick={()=>{if(step===last)seek(0);play(!running)}}>{running?'Pause':step===last?'Replay':step?'Resume':'Start'}</button>
    <button disabled={step===last} onClick={()=>{play(false);seek(step+1)}}>Step forward</button>
    <button onClick={reset}>Rewind</button>
    <label>Speed<select value={delay} onChange={e=>speed(+e.target.value)}>{[800,320,100,30].map((d,i)=><option key={d} value={d}>{['Slow','Normal','Fast','Turbo'][i]}</option>)}</select></label>
    <label className="lb-progress">Step {step} / {last}<input aria-label="Execution step" type="range" min={0} max={last} value={step} onChange={e=>{play(false);seek(+e.target.value)}}/></label>
  </div>
  return {step,controls,reset}
}
export function Range({label,value,onChange,min=0,max=100}:{label:string,value:number,onChange:(value:number)=>void,min?:number,max?:number}){
  return <label className="lb-range">{label}<b>{value}</b><input type="range" min={min} max={max} value={value} onChange={e=>onChange(+e.target.value)}/></label>
}
export function Metrics({values}:{values:Record<string,string|number>}){
  return <dl className="lb-metrics">{Object.entries(values).map(([key,value])=><div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
}
