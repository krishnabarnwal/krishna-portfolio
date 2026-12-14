import {useState} from 'react'
import {factors,risk,scenarios,weights} from './models'
import {Range,Metrics} from './Player'
const terrain=Array.from({length:32},(_,i)=>Array.from({length:81},(_,j)=>{
  const x=j*8,y=i*12-45+42*Math.sin(x/82+i*.14)+22*Math.cos(x/52-i*.05)
  return x+','+y.toFixed(1)
}).join(' '))
export default function Risk(){
  const [values,set]=useState(scenarios[1]!.values),[baseline,compare]=useState(scenarios[0]!.values)
  const {score,parts,level}=risk(values)
  const old=risk(baseline).score
  return <div className="lb-grid"><aside><h2>Terrain inputs</h2>
    {factors.map((f,i)=><Range key={f} label={f} value={values[i]!} onChange={v=>set(values.map((x,j)=>i===j?v:x))}/>)}
    <p>Indices from 0 to 100. More vegetation reduces the score.</p>
  </aside><div className="lb-view">
    <div className="lb-row">{scenarios.map(p=><button key={p.name} onClick={()=>set(p.values)} aria-pressed={p.values===values}>{p.name}</button>)}</div>
    <svg className="lb-terrain" viewBox="0 0 640 260" role="img" aria-label={'Schematic terrain, '+level+' index '+score}>
      <defs><radialGradient id="heat"><stop stopColor={score>=65?'#ff9367':'#48f4c4'}/><stop offset="1" stopColor="#112138" stopOpacity="0"/></radialGradient></defs>
      <ellipse cx="355" cy="142" rx="365" ry="255" style={{transform:'scale('+(65+score*3)/365+','+(55+score*2)/255+')'}} opacity={.3+score*.007} fill="url(#heat)"/>
      {terrain.map((points,i)=><polyline key={i} points={points} stroke="#85f6cf" strokeOpacity={i%5?.34:.86} fill="none"/>)}
      <circle cx="355" cy="142" r="6" fill="white"/><circle cx="355" cy="142" r="13" fill="none" stroke="white"/>
    </svg>
    <div aria-live="polite"><Metrics values={{[level+' risk']:score+'/100',Baseline:old,Change:(score>old?'+':'')+(score-old)}}/></div>
    <button onClick={()=>compare(values)}>Save comparison baseline</button>
    {parts.map((v,i)=><div className="lb-part" key={i}>{i===3?'Bare cover':factors[i]} · {weights[i]}% <b>{v.toFixed(2)}</b><div style={{transform:'scaleX('+v/30+')'}}/></div>)}
    <p>Illustrative points only. No real-world prediction.</p>
  </div></div>
}
