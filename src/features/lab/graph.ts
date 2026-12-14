export const methods=['Breadth-first','Depth-first','Dijkstra','A*'] as const
export type Method=typeof methods[number]
export type Grid={cols:number,cells:number[],start:number,end:number}
export function maze(example=1):Grid{
  const cells=Array<number>(63).fill(1)
  for(let i=0;i<63;i++){
    const x=i%9,y=Math.floor(i/9)
    if(example===1){
      if((x===2&&y!==2&&y!==5)||(x===6&&y!==2&&y!==5))cells[i]=0
      else if(y===2&&x>=3&&x<=5)cells[i]=5
    }else if(example===2&&((x===3&&y!==0)||(x===5&&y!==6)))cells[i]=0
  }
  return {cols:9,cells,start:19,end:25}
}
export function walk({cols,cells,start,end}:Grid,method:Method){
  if(!Number.isInteger(cols)||cols<1||cells.length%cols||cells.length>200||!cells[start]||!cells[end]||cells.some(v=>!Number.isInteger(v)||v<0))throw Error('Invalid grid')
  const seen:number[]=[],open=[start],cost=cells.map(()=>Infinity),parent=cells.map(()=>-1)
  cost[start]=0
  const route:number[]=[]
  const frames:{seen:number[],open:number[],route:number[],cost:number}[]=[]
  const save=()=>frames.push({seen:[...seen],open:[...open],route:[...route],cost:route.length?cost[end]!:0})
  const heuristic=(i:number)=>method==='A*'?Math.abs(i%cols-end%cols)+Math.abs(Math.floor(i/cols)-Math.floor(end/cols)):0
  const rank=(i:number)=>cost[i]!+heuristic(i)
  const weighted=method==='Dijkstra'||method==='A*'
  save()
  while(open.length){
    if(weighted)open.sort((a,b)=>rank(a)-rank(b)||heuristic(a)-heuristic(b))
    const i=(method==='Depth-first'?open.pop():open.shift())!
    seen.push(i)
    if(i===end){
      for(let j=end;j!==-1;j=parent[j]!)route.unshift(j)
      save()
      break
    }
    for(const j of [i%cols===cols-1?-1:i+1,i+cols,i%cols?i-1:-1,i-cols]){
      if(!cells[j]||seen.includes(j))continue
      const next=cost[i]!+cells[j]!
      if(open.includes(j)&&(!weighted||next>=cost[j]!))continue
      cost[j]=next
      parent[j]=i
      if(!open.includes(j))open.push(j)
    }
    save()
  }
  return frames
}
