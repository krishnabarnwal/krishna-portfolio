import {useRef,useState} from 'react'
import {plan,clock} from './schedule'
import {Metrics} from './Player'
const initial=[
  {name:'Database lab',minutes:50,priority:4,due:1140},
  {name:'Practice recursion',minutes:45,priority:3,due:1260},
  {name:'Portfolio review',minutes:35,priority:2,due:1320}
]
const time=(v:string)=>v?Number(v.slice(0,2))*60+Number(v.slice(3)):NaN
function Time({label,n,set}:{label:string,n:number,set:(v:number)=>void}){
  return <label>{label}<input type="time" required value={Number.isFinite(n)?clock(n):''} onChange={e=>set(time(e.target.value))}/></label>
}
export default function Planner(){
  const output=useRef<HTMLDivElement>(null)
  const [tasks,update]=useState(initial)
  const [start,begin]=useState(1080),[end,finish]=useState(1320),[pause,rest]=useState(10)
  const [fixed,change]=useState<[number,number][]>([[1140,1170]])
  const [result,set]=useState<ReturnType<typeof plan>|null>(()=>plan(initial,start,end,pause,fixed))
  const [error,warn]=useState('')
  return <div className="lb-grid lb-plan">
    <form noValidate onChange={()=>{set(null);warn('')}} onSubmit={e=>{
      e.preventDefault()
      try{set(plan(tasks,start,end,pause,fixed));warn('');output.current?.focus();output.current?.scrollIntoView({block:'start'})}catch(err){warn((err as Error).message)}
    }}>
      <h2>Study window</h2><div className="lb-fields"><Time label="From" n={start} set={begin}/><Time label="Until" n={end} set={finish}/></div>
      <label>Break minutes<input type="number" min={0} max={60} value={Number.isNaN(pause)?'':pause} onChange={e=>rest(e.target.valueAsNumber)}/></label>
      {fixed.map(([a,b],i)=><fieldset key={i}><legend>Fixed commitment {i+1}</legend><div className="lb-fields"><Time label="Begins" n={a} set={v=>change(fixed.map((r,j)=>j===i?[v,b]:r))}/><Time label="Ends" n={b} set={v=>change(fixed.map((r,j)=>j===i?[a,v]:r))}/></div>
        <button type="button" onClick={()=>{set(null);warn('');change(fixed.filter((_,j)=>i!==j))}}>Remove commitment</button></fieldset>)}
      <button type="button" disabled={fixed.length>=4} onClick={()=>{set(null);warn('');change([...fixed,[end-30,end]])}}>Add commitment</button>
      {tasks.map((task,i)=>{
        const patch=(fields:Partial<typeof task>)=>update(tasks.map((t,j)=>j===i?{...t,...fields}:t))
        return <fieldset key={i}><legend>Task {i+1}</legend>
          <label>Task name<input value={task.name} maxLength={42} onChange={e=>patch({name:e.target.value})}/></label>
          <div className="lb-fields">{(['minutes','priority'] as const).map(k=><label key={k}>{k==='minutes'?'Minutes':'Priority (1–5)'}<input type="number" min={1} max={k==='minutes'?720:5} value={Number.isNaN(task[k])?'':task[k]} onChange={e=>patch({[k]:e.target.valueAsNumber})}/></label>)}</div>
          <Time label="Deadline" n={task.due} set={v=>patch({due:v})}/>
          <button type="button" onClick={()=>{set(null);warn('');update(tasks.filter((_,j)=>j!==i))}}>Remove task</button>
        </fieldset>
      })}
      <div className="lb-row"><button type="button" disabled={tasks.length>=8} onClick={()=>{set(null);warn('');update([...tasks,{name:'',minutes:30,due:end,priority:3}])}}>Add task</button>
      <button className="lb-go" disabled={!tasks.length}>Generate schedule</button></div>
      {error&&<p role="alert">{error}</p>}
    </form>
    <div ref={output} tabIndex={-1} className="lb-view" aria-live="polite"><h2>Daily timeline</h2>
      {!result?<p>Edit your inputs and generate a new schedule.</p>:<>
        <Metrics values={{Scheduled:tasks.length-result.skipped.length,'Free minutes':result.free,Unscheduled:result.skipped.length}}/>
        {result.blocks.map(b=><div className="lb-block" data-kind={b.kind} key={b.from}><small>{clock(b.from)}–{clock(b.to)} · {b.kind}</small>{b.label}</div>)}
        <h3>Priority queue</h3><p>Earlier adjusted deadlines come first. Each priority point above 1 moves the ranking 30 minutes earlier.</p>
        {result.queue.map((t,i)=><p key={i}>{i+1}. {t.name} · P{t.priority} · {clock(t.due)} − {30*(t.priority-1)} min</p>)}
        {result.skipped.map((t,i)=><p className="lb-status lb-conflict" key={i}>Unscheduled · {t.name}. No remaining gap fits {t.minutes} minutes and any required break before {clock(t.due)}.</p>)}
      </>}
    </div>
  </div>
}
