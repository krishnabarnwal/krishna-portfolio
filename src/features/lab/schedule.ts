export type Task={name:string,minutes:number,priority:number,due:number}
export type Block={from:number,to:number,label:string,kind:'Study'|'Break'|'Fixed'}
export const clock=(minutes:number)=>String(Math.floor(minutes/60)).padStart(2,'0')+':'+String(minutes%60).padStart(2,'0')
export function plan(tasks:Task[],start:number,end:number,pause:number,fixed:[number,number][]){
  const valid=(n:number,max=1439)=>Number.isInteger(n)&&n>=0&&n<=max
  if(!valid(start)||!valid(end)||end<=start||!valid(pause,60))throw Error('Choose a same-day window and a break of 0–60 minutes.')
  if(tasks.some(t=>!t.name.trim()||!valid(t.minutes,720)||!t.minutes||!valid(t.due)||!valid(t.priority,5)||!t.priority))throw Error('Enter a task name, 1–720 whole minutes, priority 1–5 and a deadline.')
  const blocks:Block[]=[]
  const gaps:{from:number,to:number}[]=[]
  let cursor=start
  for(const [from,to] of [...fixed].sort((a,b)=>a[0]-b[0])){
    if(!valid(from)||!valid(to)||from<cursor||to<=from||to>end)throw Error('Fixed commitments must fit inside the study window without overlapping.')
    gaps.push({from:cursor,to:from})
    blocks.push({from,to,label:'Commitment',kind:'Fixed'})
    cursor=to
  }
  gaps.push({from:cursor,to:end})
  const queue=tasks.map(t=>({...t,rank:t.due-30*(t.priority-1)})).sort((a,b)=>a.rank-b.rank)
  const skipped:Task[]=[]
  // Place in chronological order. A fixed commitment cannot count as a break.
  let lastEnd=-1
  for(const t of queue){
    let placed=false
    for(const gap of gaps){
      const from=Math.max(gap.from,lastEnd)
      const rest=lastEnd<0?0:pause
      const to=from+rest+t.minutes
      if(to>gap.to||to>t.due)continue
      if(rest)blocks.push({from,to:from+rest,label:'Break',kind:'Break'})
      blocks.push({from:from+rest,to,label:t.name,kind:'Study'})
      lastEnd=to
      placed=true
      break
    }
    if(!placed)skipped.push(t)
  }
  return {queue,skipped,blocks:blocks.sort((a,b)=>a.from-b.from),free:end-start-blocks.reduce((sum,b)=>sum+b.to-b.from,0)}
}
