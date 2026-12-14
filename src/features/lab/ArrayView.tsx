import {useState,useMemo} from 'react'
import {algorithms,trace,parseArray,type Algorithm} from './arrays'
import {Metrics,Range,usePlayback} from './Player'

const seed=[46,19,73,32,81,54,12,65]
export default function ArrayView(){
  const [method,choose]=useState<Algorithm>('Bubble sort')
  const [data,set]=useState(seed),[raw,edit]=useState(seed.join(', ')),[target,aim]=useState('32')
  const [error,warn]=useState('')
  const searching=method.endsWith('search')
  const frames=useMemo(()=>trace(data,method,Number(target)),[data,method,target])
  const {step,reset,controls}=usePlayback(frames.length-1)
  const f=frames[step]!
  const [desc,best,avg,worst,space,stable,compare,write]=algorithms[method]
  function apply(numbers:number[]){
    set(numbers)
    edit(numbers.join(', '))
    reset()
    warn('')
  }
  function random(n:number){apply(Array.from({length:n},()=>Math.floor(Math.random()*95)+4))}
  const valid=!searching||(/^-?\d+$/.test(target)&&Math.abs(+target)<=99)
  const dirty=raw!==data.join(', ')
  const min=Math.min(0,...data),max=Math.max(1,...data)
  return <div className="lb-grid"><aside><h2>Input</h2>
    <label>Algorithm<select value={method} onChange={e=>{reset();choose(e.target.value as Algorithm)}}>{Object.keys(algorithms).map(x=><option key={x}>{x}</option>)}</select></label>
    {searching&&<label>Target<input type="number" value={target} min="-99" max="99" onChange={e=>{aim(e.target.value);reset()}}/></label>}
    <label>Custom input<textarea rows={2} value={raw} onChange={e=>{reset();edit(e.target.value);warn('')}}/></label>
    <div className="lb-row"><button onClick={()=>{try{apply(parseArray(raw))}catch(e){warn((e as Error).message)}}}>Apply input</button>
    <button onClick={()=>random(data.length)}>Randomize</button></div>
    {error&&<p role="alert">{error}</p>}
    <Range label="Random input size" value={data.length} min={1} max={20} onChange={random}/>
    <p>{desc}</p>
    <p>Time · best O({best}), average O({avg}), worst O({worst}).<br/>Extra space · {space==='1'?'O(1)':space==='n'?'O(n)':space}. {stable==='Not applicable'?'':stable+'.'}</p>
  </aside><div className="lb-view">
    <div className="lb-bars" role="group" aria-label="Array in position order">{f.a.map((v,i)=><div key={i} data-state={f.active.includes(i)?'active':f.line===3&&!searching?'sorted':''}>
      <strong>{v}</strong><span style={{transform:'scaleY('+(.07+.93*(v-min)/(max-min))+')'}}/><small>{f.active.includes(i)?'↑':i+1}</small>
    </div>)}</div>
    <p role="status" className="lb-status">{!valid?'Enter a whole target from −99 to 99.':dirty?'Apply your input to update the array.':f.note}</p>
    {valid&&!dirty&&controls}
    <Metrics values={{Comparisons:f.comparisons,Swaps:f.swaps,Writes:f.writes,Operations:f.comparisons+f.writes}}/>
    <ol className="lb-code">{['prepare input',compare,write,searching?'return match or absent':'return sorted array'].map((v,i)=><li key={v} aria-current={i===f.line?'step':undefined}>{i===f.line?'› ':'  '}{v}</li>)}</ol>
    <p>↑ active position · 1 swap = 2 writes. Operations count comparisons plus writes. Heights start at the lowest value or zero.</p>
  </div></div>
}
