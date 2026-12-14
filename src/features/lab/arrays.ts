export const algorithms={
  'Bubble sort':['Compare adjacent items until a pass makes no swaps. Useful for spotting nearly sorted data.','n','n²','n²','1','Stable','compare neighbors','swap if reversed'],
  'Selection sort':['Scan the remaining suffix for its smallest key. Useful when swaps are expensive.','n²','n²','n²','1','Unstable','compare with minimum','swap minimum into place'],
  'Insertion sort':['Shift larger keys right and insert the held key. Useful for short, nearly sorted runs.','n','n²','n²','1','Stable','compare with held key','shift or insert key'],
  'Merge sort':['Split in half, then merge sorted runs. Useful when ties must retain their order.','n log n','n log n','n log n','n','Stable','compare heads of copied runs','write next merged item'],
  'Quick sort':['Partition around the last key and recurse. Small working sets can be fast, but ordered input gives poor pivots.','n log n','n log n','n²','log n average, n worst','Unstable','compare with last pivot','swap into partition'],
  'Linear search':['Inspect each key in order. Useful when input is unsorted.','1','n','n','1','Not applicable','compare with target','advance if different'],
  'Binary search':['Halve the interval after each comparison. Requires ascending input to discard one side safely. The preview sorts first, outside the search counts.','1','log n','log n','1','Not applicable','compare midpoint with target','discard one half']
} as const
export type Algorithm=keyof typeof algorithms
export function parseArray(raw:string){
  const tokens=raw.trim().split(/[ ,]+/)
  if(!raw.trim()||tokens.length>20||tokens.some(t=>!/^[-+]?\d+$/.test(t)||Math.abs(+t)>99)||/,(\s*),/.test(raw))throw Error('Use 1–20 integers from −99 to 99, separated by commas or spaces.')
  return tokens.map(Number)
}
export function trace(source:number[],method:Algorithm,target=0){
  if(source.length>20||!source.every(Number.isFinite))throw Error('Invalid array')
  const a=[...source],n=a.length
  if(method==='Binary search')a.sort((x,y)=>x-y)
  let comparisons=0,writes=0,swaps=0,found=-1
  const frame=(note:string,line:number,active:number[])=>({a:[...a],note,line,active,comparisons,writes,swaps,found})
  const steps=[frame(method==='Binary search'?'Sorted copy ready':'Input ready',0,[])]
  function compare(i:number,j:number,value=a[j]!,left=a[i]!){
    comparisons++
    steps.push(frame('Compare '+left+' with '+value,1,j<0?[i]:[i,j]))
    return left-value
  }
  function swap(i:number,j:number){
    if(i===j)return
    const tmp=a[i]!
    a[i]=a[j]!
    a[j]=tmp
    swaps++
    writes+=2
    steps.push(frame('Swap positions '+(i+1)+' and '+(j+1),2,[i,j]))
  }
  function put(i:number,v:number){
    a[i]=v
    writes++
    steps.push(frame('Write '+v+' at position '+(i+1),2,[i]))
  }
  function divide(l:number,r:number){
    if(l>=r)return
    if(method==='Quick sort'){
      let k=l
      for(let i=l;i<r;i++)if(compare(i,r)<0)swap(k++,i)
      swap(k,r)
      divide(l,k-1)
      divide(k+1,r)
    }else{
      const m=(l+r)>>1
      divide(l,m)
      divide(m+1,r)
      const b=a.slice(l,r+1)
      let i=0,j=m-l+1
      for(let k=l;k<=r;k++){
        const takeLeft=j>=b.length||(i<=m-l&&compare(i+l,j+l,b[j]!,b[i]!)<=0)
        put(k,b[takeLeft?i++:j++]!)
      }
    }
  }
  if(method==='Linear search'||method==='Binary search'){
    let lo=0,hi=n-1
    while(lo<=hi){
      const i=method==='Binary search'?(lo+hi)>>1:lo
      const diff=compare(i,-1,target)
      if(diff===0){found=i;break}
      if(method==='Linear search'||diff<0)lo=i+1
      else hi=i-1
      steps.push(frame(lo>hi?'No candidates left':'Next range · '+(lo+1)+'–'+(hi+1),2,[]))
    }
    steps.push(frame(found<0?'Target absent':'Found at position '+(found+1),3,found<0?[]:[found]))
    return steps
  }
  if(method==='Bubble sort'){
    for(let end=n-1;end>0;end--){
      let changed=false
      for(let j=0;j<end;j++)if(compare(j,j+1)>0){swap(j,j+1);changed=true}
      if(!changed)break
    }
  }else if(method==='Selection sort'){
    for(let i=0;i<n-1;i++){
      let min=i
      for(let j=i+1;j<n;j++)if(compare(j,min)<0)min=j
      swap(i,min)
    }
  }else if(method==='Insertion sort'){
    for(let i=1;i<n;i++){
      const held=a[i]!
      let j=i
      while(j>0&&compare(j-1,-1,held)>0){put(j,a[j-1]!);j--}
      put(j,held)
    }
  }else divide(0,n-1)
  steps.push(frame('Sorted in ascending order',3,[]))
  return steps
}
