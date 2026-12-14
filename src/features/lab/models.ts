export const topics=[
  {title:'API design',quality:96,fit:88},
  {title:'Mapping rainfall',quality:78,fit:90},
  {title:'Database indexes',quality:80,fit:62}
]
export function evaluate(min:number,memory:string[],quality=50,selected=topics.map(t=>t.title)){
  const rows=topics.map(t=>{
    const score=Math.round((quality*t.quality+(100-quality)*t.fit)/100)
    const reason=!selected.includes(t.title)?'Excluded':memory.includes(t.title)?'Covered':score<min?'Below minimum':'Eligible'
    return {...t,score,reason}
  })
  const winner=rows.filter(r=>r.reason==='Eligible').sort((a,b)=>b.score-a.score)[0]
  return {rows,winner}
}
export const assets=[
  ['Library','Document search','Review','The access review is overdue.','Search',12],
  ['Studio','Media preview','Low','The asset record needs an owner.','Media',5],
  ['Archive','Backup storage','Priority','The scheduled restore check is overdue.','Storage',25]
] as const
export function posture(resolved:number[]){
  return 100-assets.reduce((sum,a,i)=>sum+(resolved.includes(i)?0:a[5]),0)
}
export function weighted(values:number[],weights:number[]){
  if(values.length!==weights.length||values.some(x=>!Number.isFinite(x)||x<0||x>100))throw Error('Invalid indices')
  return Math.round(values.reduce((sum,v,i)=>sum+v*weights[i]!,0)/100)
}
export const factors=['Rainfall','Slope','Saturation','Vegetation','Exposure']
export const weights=[30,20,20,15,15]
export const scenarios=[
  {name:'Normal conditions',values:[15,30,20,80,35]},
  {name:'Moderate rainfall',values:[55,40,50,60,50]},
  {name:'Heavy rainfall',values:[95,60,70,30,65]},
  {name:'Saturated terrain',values:[85,80,100,15,85]}
]
export function risk(values:number[]){
  const input=values.map((x,i)=>i===3?100-x:x)
  const score=weighted(input,weights)
  return {score,parts:input.map((x,i)=>x*weights[i]!/100),level:score<35?'Low':score<65?'Moderate':'High'}
}
