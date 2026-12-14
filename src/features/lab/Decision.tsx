import {useState} from 'react'
import {evaluate,topics} from './models'
import {Range} from './Player'
const stages=['Discover','Evaluate','Filter','Decide','Preview','Remember']
const all=topics.map(t=>t.title)
export default function Decision(){
  const [min,setMin]=useState(80),[weight,setWeight]=useState(50)
  const [selected,select]=useState(all),[exclude,toggle]=useState(true)
  const [history,save]=useState<string[]>([])
  const [stage,show]=useState(0)
  const [prior,remember]=useState(['API design'])
  const memory=stage===6&&history.at(-1)?[...prior,history.at(-1)!]:prior
  const pending=prior
  const {rows,winner}=evaluate(min,exclude?pending:[],weight,selected)
  const result=winner?winner.title+' wins with '+winner.score+' points.':'Skip this cycle. No topic qualifies.'
  const messages=['Choose topics or run the entire cycle.',selected.length+' topics in this cycle.','Each total combines quality and fit.',rows.filter(r=>r.reason==='Eligible').length+' eligible topics remain.',result,winner?'Draft prompt · Explain '+winner.title+' with one worked example.':'No draft this cycle.',winner?'Saved '+winner.title+' in local memory.':'No change to memory.']
  function move(n:number){
    if(n===6){
      const next=evaluate(min,exclude?memory:[],weight,selected)
      remember([...new Set(memory)])
      save([...history.slice(-49),next.winner?.title??''])
    }
    else if(stage===6)remember([...new Set(memory)])
    show(n)
  }
  return <div className="lb-grid"><aside onChange={()=>{remember([...new Set(memory)]);show(0)}}>
    <h2>Editorial rules</h2>
    <Range label="Minimum score" value={min} onChange={setMin}/>
    <Range label="Quality weight" value={weight} onChange={setWeight}/>
    <p>Audience fit · {100-weight}%</p>
    <label><input type="checkbox" checked={exclude} onChange={e=>toggle(e.target.checked)}/> Exclude covered topics</label>
    <fieldset><legend>Candidates</legend>{all.map(t=><label key={t}><input type="checkbox" checked={selected.includes(t)} onChange={e=>select(e.target.checked?[...selected,t]:selected.filter(x=>x!==t))}/> {t}</label>)}</fieldset>
    <p>Illustrative rules, no model calls. Equal scores follow list order.</p>
  </aside><div className="lb-view">
    <ol className="lb-stages">{stages.map((v,i)=><li key={v} data-done={i<stage} aria-current={stage===i+1?'step':undefined}>{i<stage?'✓ ':i+1+' '}{v}</li>)}</ol>
    <div className="lb-row"><button className="lb-go" onClick={()=>move(6)}>Run cycle</button>
    <button onClick={()=>move(stage===6?1:stage+1)}>Step forward</button></div>
    <p className="lb-status" role="status">{stage===6&&winner&&messages[5]} {messages[stage]} {stage!==4&&stage>=3&&result}</p>
    <table><caption>Candidate evaluation · {stage<2?'preview':'current cycle'}</caption><thead><tr><th>Topic</th><th>Quality</th><th>Fit</th><th>Total</th></tr></thead><tbody>
    {rows.map(r=><tr key={r.title} data-choice={winner===r}><th>{r.title}<small>{r.reason!=='Eligible'?r.reason:r===winner?'Top choice':'Lower rank'}</small></th><td>{r.quality}</td><td>{r.fit}</td><td><b>{r.score}</b><span className="lb-score" style={{transform:'scaleX('+r.score/100+')'}}/></td></tr>)}</tbody></table>
    <p className="lb-memory" key={history.length}>Memory · {[...new Set(memory)].join(', ')}</p>
    <p>Recent cycles (up to 50) · {history.length?history.map((v,i)=>[i+1,v||'Skipped'].join(' ')).join(' → '):'No completed cycles'}</p>
  </div></div>
}
