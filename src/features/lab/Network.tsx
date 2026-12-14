import {useState} from 'react'
import {assets,posture} from './models'
import {Metrics} from './Player'
export default function Network(){
  const [severity,level]=useState('All'),[category,filter]=useState('All')
  const [picked,pick]=useState(0),[fixed,resolve]=useState<number[]>([])
  const status=(i:number)=>fixed.includes(i)?'Resolved':assets[i]![2]
  const visible=assets.map((_,i)=>i).filter(i=>(severity==='All'||status(i)===severity)&&(category==='All'||assets[i]![4]===category))
  const current=visible.includes(picked)?picked:visible[0]
  const asset=current===undefined?null:assets[current]
  return <div className="lb-grid"><aside>
    <h2>Inventory</h2>
    <label>Severity<select value={severity} onChange={e=>level(e.target.value)}>{['All','Priority','Review','Low','Resolved'].map(x=><option key={x}>{x}</option>)}</select></label>
    <label>Service category<select value={category} onChange={e=>filter(e.target.value)}>{['All',...assets.map(a=>a[4])].map(x=><option key={x}>{x}</option>)}</select></label>
    <p>Fictional assets and services. The posture score always covers the whole network.</p>
  </aside><div className="lb-view">
    <Metrics values={{'Posture':posture(fixed)+'/100','Outstanding':3-fixed.length,'Visible':visible.length}}/>
    <div className="lb-net"><span>Shared hub</span>
      <svg viewBox="0 0 300 65" preserveAspectRatio="none" aria-hidden="true">{assets.map((a,i)=><path data-selected={current===i} key={a[0]} d={'M150 0Q150 32 '+(50+i*100)+' 49V65'} stroke="currentColor" strokeWidth={current===i?2:1} opacity={visible.includes(i)?1:0.15} fill="none"/>)}</svg>
      {assets.map((a,i)=><button key={a[0]} disabled={!visible.includes(i)} aria-pressed={current===i} onClick={()=>pick(i)}>{a[0]}<small>{fixed.includes(i)?'✓ ':''}{status(i)}</small></button>)}
    </div>
    <div role="status" className="lb-status">{asset&&current!==undefined?<><strong>{asset[0]} · {asset[1]}</strong><p>{fixed.includes(current)?'Review completed.':asset[3]+' Impact −'+asset[5]+' points.'}</p></>:'No matching assets. Change a filter.'}</div>
    {fixed.length>0&&<p role="status">Resolved · {assets[fixed.at(-1)!]![0]} (+{assets[fixed.at(-1)!]![5]} points)</p>}
    {current!==undefined&&!fixed.includes(current)&&<button className="lb-go" onClick={()=>resolve([...fixed,current])}>Simulate remediation</button>}
  </div></div>
}
