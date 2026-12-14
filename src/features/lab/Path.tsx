import {useMemo,useState} from 'react'
import {maze,methods,walk,type Method} from './graph'
import {Metrics,usePlayback} from './Player'
const tools=['Wall','Erase','Weight ×5','Start node','Destination']
export default function Path(){
  const [grid,set]=useState(()=>maze()),[method,choose]=useState<Method>('Breadth-first')
  const [tool,select]=useState(tools[0]!),[error,warn]=useState('')
  const [cursor,focus]=useState(0)
  const frames=useMemo(()=>walk(grid,method),[grid,method])
  const {step,controls,reset}=usePlayback(frames.length-1)
  const frame=frames[step]!
  const done=step===frames.length-1
  function paint(i:number){
    reset()
    if(i===grid.start||i===grid.end){warn('Move the existing endpoint to another square first.');return}
    warn('')
    const cells=[...grid.cells]
    cells[i]=tool==='Wall'?0:tool==='Weight ×5'?5:1
    set({cells,cols:9,start:tool==='Start node'?i:grid.start,end:tool==='Destination'?i:grid.end})
  }
  return <div className="lb-grid"><aside><h2>Route settings</h2>
    <label>Search method<select value={method} onChange={e=>{reset();choose(e.target.value as Method)}}>{methods.map(m=><option key={m}>{m}</option>)}</select></label>
    <fieldset><legend>Editing tool</legend><div className="lb-row">{tools.map(t=><button key={t} aria-pressed={tool===t} onClick={()=>{select(t);warn('')}}>{t}</button>)}</div></fieldset>
    <p>Tap, drag or use arrow keys and Enter. Edits restart playback.</p>
    <div className="lb-row">{['Clear grid','Crossing','Detour'].map((name,i)=><button key={i} onClick={()=>{set(maze(i));reset();warn('')}}>{name}</button>)}</div>
    {error&&<p role="alert">{error}</p>}
    <p>{method==='Breadth-first'?'Fewest moves. Weights do not influence exploration.':method==='Depth-first'?'Follows one branch deeply. May miss a shorter route.':method==='Dijkstra'?'Prioritizes the lowest accumulated cost.':'Balances accumulated cost with Manhattan distance to the destination.'}</p>
  </aside><div className="lb-view">
    <div className="lb-board">{grid.cells.map((v,i)=>{
      const state=!v?'wall':frame.route.includes(i)?'path':frame.seen.includes(i)?'visited':frame.open.includes(i)?'frontier':'empty'
      const mark=i===grid.start?'S':i===grid.end?'D':v===0?'■':v===5?'5':state==='path'?'◆':state==='visited'?'·':state==='frontier'?'+':''
      return <button key={i} tabIndex={cursor===i?0:-1} onFocus={()=>focus(i)} onKeyDown={e=>{
        const dx=i%9
        const delta=({ArrowUp:-9,ArrowDown:9,ArrowLeft:dx?-1:0,ArrowRight:dx<8?1:0} as Record<string,number>)[e.key]
        if(delta===undefined)return
        e.preventDefault()
        const next=e.currentTarget.parentElement?.children.item(i+delta) as HTMLButtonElement|null
        next?.focus()
      }} onPointerDown={e=>{if(e.pointerType==='mouse'&&e.button===0&&tools.indexOf(tool)<3)paint(i)}}
      onPointerEnter={e=>{if(e.pointerType==='mouse'&&e.buttons===1&&tools.indexOf(tool)<3)paint(i)}} data-cell={state} onClick={()=>paint(i)} aria-label={'Row '+(Math.floor(i/9)+1)+' column '+(i%9+1)+' '+state+' '+(mark==='S'?'S start':mark==='D'?'D destination':v===5?'weight 5':'')}>{mark}</button>
    })}</div>
    <p>S start · D destination · ■ wall · 5 weight · + frontier · dot visited · ◆ path</p>
    {controls}
    <Metrics values={{Visited:frame.seen.length,Frontier:frame.open.length,Moves:done&&frame.route.length?frame.route.length-1:'—',Cost:done&&frame.route.length?frame.cost:'—'}}/>
    <p className="lb-status" role="status">{done?frame.route.length?'Path found':'No path exists':step?'Exploring the grid':'Ready to explore'}</p>
  </div></div>
}
