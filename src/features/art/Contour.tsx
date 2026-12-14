// Closed splines keep the server-rendered poster compact at every device width.
function contour(t:number){
  const points=Array.from({length:16},(_,i)=>{
    const a=Math.PI*i/8
    const radius=1+.11*Math.sin(3*a+4*t)+.055*Math.cos(5*a-3*t)
    return [345+Math.cos(a)*(266-210*t)*radius+48*Math.sin(t*5),
      325+Math.sin(a)*(224-180*t)*radius-49*Math.cos(a*2-4*t)-45*t]
  })
  const p=(i:number)=>points[(i+16)%16]!
  const xy=(i:number,k:number)=>p(i)[k]!
  const pair=(i:number)=>[0,1].map(k=>((xy(i,k)+xy(i+1,k))/2).toFixed(1)).join(',')
  return 'M'+pair(-1)+'Q'+points.map((v,i)=>v.map(n=>n.toFixed(1)).join(',')+' '+pair(i)).join(' ')+'Z'
}
export function Terrain(){
  return <g transform="rotate(-21 345 325)" fill="none" stroke="url(#contour-ink)">
    {Array.from({length:72},(_,i)=><path key={i} d={contour(i/71)} strokeWidth={i%9===0?1.75:1.08} opacity={.6+.38*Math.sin(i/71*Math.PI)}/>)}
  </g>
}
export function Grid(){
  return <g stroke="currentColor" opacity=".4">
    <path strokeDasharray="2 9" d="M30 320H650M340 28V610"/>
    <circle fill="none" strokeDasharray="1 6" cx="340" cy="320" r="284"/>
    {[[72,120],[608,120],[72,520],[608,520]].map(([x,y],i)=>
      <path key={i} transform={'translate('+x+' '+y+')'} d="M-5 0H5M0 -5V5"/>)}
  </g>
}
export function NodePoint({x,y,blue=false}:{x:number,y:number,blue?:boolean}){
  return <g transform={'translate('+x+' '+y+')'} fill={blue?'var(--blue)':'var(--accent)'}>
    <circle r="18" opacity=".09"/><circle r="10" opacity=".22"/>
    <circle r="5.5" stroke="var(--ink)" strokeWidth="1"/><circle r="2" fill="var(--ink)"/>
  </g>
}
export function Orbit(){
  return <g transform="rotate(-31 340 320)">
    <ellipse cx="340" cy="320" rx="364" ry="126" fill="none" stroke="url(#orbit-ink)" strokeWidth="1.45"/>
    <NodePoint x={66} y={237} blue/><NodePoint x={630} y={244}/><NodePoint x={395} y={444}/>
  </g>
}
export function Contour(){
  return <svg viewBox="0 0 680 640" className="contour" aria-hidden="true">
    <defs>
      <linearGradient id="contour-ink" x1="0" y1=".25" x2="1" y2=".55">
        <stop stopColor="var(--blue)"/><stop offset=".32" stopColor="var(--violet)"/>
        <stop offset=".57" stopColor="var(--accent)"/><stop offset=".86" stopColor="var(--violet)"/>
        <stop offset="1" stopColor="var(--accent)"/>
      </linearGradient>
      <linearGradient id="orbit-ink" x1="0" y1="0" x2=".15" y2="1">
        <stop stopColor="var(--accent)" stopOpacity=".35"/><stop offset="1" stopColor="var(--accent)"/>
      </linearGradient>
    </defs>
    <Grid/><Terrain/><Orbit/>
  </svg>
}
